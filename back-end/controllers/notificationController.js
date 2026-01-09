const Notification = require('../models/Notification');
const User = require('../models/User');
const mongoose = require('mongoose');

// @desc    Create notification
// @route   POST /api/notifications
// @access  Private/Admin/Teacher
exports.createNotification = async (req, res) => {
  try {
    // DEBUG: Log request info
    console.log('=== CREATE NOTIFICATION DEBUG ===');
    console.log('1. req.user:', req.user ? { id: req.user.id, role: req.user.role, fullName: req.user.fullName } : 'MISSING');
    console.log('2. req.body:', req.body);

    // Validate authenticated user
    if (!req.user || !req.user.id) {
      console.log('ERROR: req.user is missing');
      return res.status(401).json({
        success: false,
        message: 'غير مصرح لك بالوصول'
      });
    }

    const { title, message, type, priority, link, targetType, targetRole, targetUser } = req.body;
    console.log('3. Extracted fields:', { title, message, type, priority, targetType, targetRole, targetUser });

    // Validate required fields from frontend
    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: 'عنوان الإشعار مطلوب'
      });
    }

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: 'محتوى الإشعار مطلوب'
      });
    }

    if (!targetType) {
      return res.status(400).json({
        success: false,
        message: 'يجب تحديد نوع المستلمين'
      });
    }

    // Get recipient user IDs based on targetType
    let recipientUserIds = [];

    console.log('4. targetType:', targetType);

    if (targetType === 'all') {
      // Get all active users (excluding the sender)
      const users = await User.find({ 
        isActive: true,
        _id: { $ne: req.user.id } // Exclude sender
      }).select('_id');
      recipientUserIds = users.map(u => u._id);
      console.log('5. targetType=all: Found', users.length, 'users');
      console.log('   recipientUserIds:', recipientUserIds);
    } else if (targetType === 'role' && targetRole) {
      // Get all users with specific role (excluding the sender)
      const users = await User.find({ 
        role: targetRole, 
        isActive: true,
        _id: { $ne: req.user.id } // Exclude sender
      }).select('_id');
      recipientUserIds = users.map(u => u._id);
      console.log('5. targetType=role:', targetRole, '- Found', users.length, 'users');
      console.log('   recipientUserIds:', recipientUserIds);
    } else if (targetType === 'user' && targetUser) {
      // Single user
      console.log('5. targetType=user, targetUser:', targetUser);
      if (!mongoose.Types.ObjectId.isValid(targetUser)) {
        console.log('ERROR: Invalid targetUser ObjectId');
        return res.status(400).json({
          success: false,
          message: 'معرف المستخدم غير صالح'
        });
      }

      const user = await User.findById(targetUser);
      if (!user) {
        console.log('ERROR: User not found');
        return res.status(404).json({
          success: false,
          message: 'المستخدم غير موجود'
        });
      }

      if (!user.isActive) {
        console.log('ERROR: User not active');
        return res.status(400).json({
          success: false,
          message: 'المستخدم غير نشط'
        });
      }

      recipientUserIds = [user._id];
      console.log('   recipientUserIds:', recipientUserIds);
    } else {
      console.log('ERROR: Invalid targetType or missing required fields');
      return res.status(400).json({
        success: false,
        message: 'يجب تحديد نوع المستلمين بشكل صحيح'
      });
    }

    // Check if we have recipients
    if (recipientUserIds.length === 0) {
      console.log('ERROR: No recipients found');
      return res.status(400).json({
        success: false,
        message: 'لا يوجد مستخدمين صالحين للرسالة'
      });
    }

    console.log('6. Final recipientUserIds:', recipientUserIds);

    // Prepare notification data
    const senderId = new mongoose.Types.ObjectId(req.user.id);
    console.log('7. senderId:', senderId);

    // Validate type and priority enums
    const validTypes = ['info', 'success', 'warning', 'error', 'course', 'test', 'general'];
    const validPriorities = ['low', 'medium', 'high', 'urgent'];
    
    const notificationType = validTypes.includes(type) ? type : 'info';
    const notificationPriority = validPriorities.includes(priority) ? priority : 'medium';

    console.log('8. Validated type:', notificationType, 'priority:', notificationPriority);

    const notificationBase = {
      title: title.trim(),
      message: message.trim(),
      type: notificationType,
      priority: notificationPriority,
      link: link ? link.trim() : '',
      sentBy: senderId,
      targetType
    };

    // Add targetRole or targetUser if applicable
    if (targetType === 'role' && targetRole) {
      notificationBase.targetRole = targetRole;
    }
    if (targetType === 'user' && targetUser) {
      notificationBase.targetUser = new mongoose.Types.ObjectId(targetUser);
    }

    console.log('9. notificationBase:', notificationBase);

    // Create one notification per recipient
    const notificationsToCreate = recipientUserIds.map((recipientId, index) => {
      // Ensure recipientId exists
      if (!recipientId) {
        console.error(`ERROR: Recipient ID at index ${index} is undefined`);
        throw new Error(`Recipient ID at index ${index} is undefined`);
      }

      // recipientId is already an ObjectId from the query, but ensure it's valid
      let recipientObjectId;
      if (recipientId instanceof mongoose.Types.ObjectId) {
        recipientObjectId = recipientId;
      } else if (typeof recipientId === 'string' || recipientId.toString) {
        const idString = recipientId.toString();
        if (!mongoose.Types.ObjectId.isValid(idString)) {
          console.error(`ERROR: Invalid recipient ID at index ${index}:`, idString);
          throw new Error(`Invalid recipient ID at index ${index}: ${idString}`);
        }
        recipientObjectId = new mongoose.Types.ObjectId(idString);
      } else {
        console.error(`ERROR: Unexpected recipient ID type at index ${index}:`, typeof recipientId, recipientId);
        throw new Error(`Invalid recipient ID type at index ${index}`);
      }

      const notification = {
        ...notificationBase,
        user: recipientObjectId // This is the recipient (required field)
      };

      // Final validation
      if (!notification.user) {
        console.error(`ERROR: Notification ${index} has no user field after processing`);
        throw new Error(`Notification at index ${index}: user field is missing`);
      }

      return notification;
    });

    console.log('10. notificationsToCreate count:', notificationsToCreate.length);
    console.log('11. First notification sample:', notificationsToCreate[0] ? {
      user: notificationsToCreate[0].user,
      title: notificationsToCreate[0].title,
      message: notificationsToCreate[0].message ? 'present' : 'missing',
      type: notificationsToCreate[0].type,
      priority: notificationsToCreate[0].priority,
      sentBy: notificationsToCreate[0].sentBy
    } : 'EMPTY');

    // Validate all notifications have required fields
    for (let i = 0; i < notificationsToCreate.length; i++) {
      const notif = notificationsToCreate[i];
      if (!notif.user) {
        console.log(`ERROR: Notification ${i} missing user field`);
        throw new Error(`Notification at index ${i}: user field is required`);
      }
      if (!notif.title || !notif.title.trim()) {
        console.log(`ERROR: Notification ${i} missing title`);
        throw new Error(`Notification at index ${i}: title is required`);
      }
      if (!notif.message || !notif.message.trim()) {
        console.log(`ERROR: Notification ${i} missing message`);
        throw new Error(`Notification at index ${i}: message is required`);
      }
    }

    console.log('12. All validations passed, attempting insertMany...');

    // Insert all notifications with detailed error handling
    let createdNotifications;
    try {
      createdNotifications = await Notification.insertMany(notificationsToCreate, { ordered: false });
      console.log('13. SUCCESS: Created', createdNotifications.length, 'notifications');
    } catch (insertError) {
      console.error('14. ERROR in insertMany:', insertError);
      console.error('   Error name:', insertError.name);
      console.error('   Error message:', insertError.message);
      if (insertError.errors) {
        console.error('   Validation errors:', insertError.errors);
      }
      if (insertError.writeErrors) {
        console.error('   Write errors:', insertError.writeErrors);
      }
      throw insertError;
    }

    // Emit Socket.io events for real-time notifications
    try {
      const io = req.app.get('io');
      if (io) {
        // Emit to each recipient's personal room
        createdNotifications.forEach((notification) => {
          const recipientId = notification.user.toString();
          
          // Emit to user's personal room
          io.to(`user:${recipientId}`).emit('new-notification', {
            _id: notification._id,
            title: notification.title,
            message: notification.message,
            type: notification.type,
            priority: notification.priority,
            link: notification.link,
            isRead: notification.isRead,
            createdAt: notification.createdAt,
            sentBy: notification.sentBy
          });
        });
        console.log('14. Emitted Socket.io events to', createdNotifications.length, 'recipients');
      } else {
        console.warn('14. Socket.io not available, skipping real-time notification');
      }
    } catch (socketError) {
      console.error('14. Error emitting Socket.io events:', socketError);
      // Don't fail the request if Socket.io fails
    }

    console.log('15. Sending success response');
    res.status(201).json({
      success: true,
      message: `تم إرسال الإشعار إلى ${createdNotifications.length} مستخدم`,
      count: createdNotifications.length,
      notifications: createdNotifications
    });
  } catch (error) {
    console.error('=== CREATE NOTIFICATION ERROR ===');
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    
    // If it's a validation error, provide more details
    if (error.name === 'ValidationError') {
      const validationErrors = {};
      if (error.errors) {
        Object.keys(error.errors).forEach(key => {
          validationErrors[key] = error.errors[key].message;
        });
      }
      console.error('Validation errors:', validationErrors);
      
      return res.status(400).json({
        success: false,
        message: 'خطأ في التحقق من البيانات',
        errors: validationErrors,
        details: error.message
      });
    }

    // If it's a bulk write error
    if (error.name === 'BulkWriteError') {
      console.error('Bulk write errors:', error.writeErrors);
      return res.status(400).json({
        success: false,
        message: 'خطأ في حفظ بعض الإشعارات',
        details: error.message,
        writeErrors: error.writeErrors
      });
    }

    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في إنشاء الإشعار',
      error: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

// @desc    Get user notifications
// @route   GET /api/notifications
// @access  Private
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .limit(50);

    const unreadCount = await Notification.countDocuments({
      user: req.user.id,
      isRead: false
    });

    res.json({
      success: true,
      notifications,
      unreadCount
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب الإشعارات'
    });
  }
};

// @desc    Mark notification as read
// @route   PUT /api/notifications/:id/read
// @access  Private
exports.markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'الإشعار غير موجود'
      });
    }

    if (notification.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'ليس لديك صلاحية للوصول إلى هذا الإشعار'
      });
    }

    notification.isRead = true;
    notification.readAt = Date.now();
    
    // Add to viewedBy if not already there
    const alreadyViewed = notification.viewedBy.some(
      v => v.user.toString() === req.user.id
    );
    if (!alreadyViewed) {
      notification.viewedBy.push({
        user: req.user.id,
        viewedAt: Date.now()
      });
    }
    
    await notification.save();

    res.json({
      success: true,
      notification
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في تحديث الإشعار'
    });
  }
};

// @desc    Mark all notifications as read
// @route   PUT /api/notifications/read-all
// @access  Private
exports.markAllAsRead = async (req, res) => {
  try {
    await Notification.updateMany(
      { user: req.user.id, isRead: false },
      { isRead: true, readAt: Date.now() }
    );

    res.json({
      success: true,
      message: 'تم تحديد جميع الإشعارات كمقروءة'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في تحديث الإشعارات'
    });
  }
};

// @desc    Delete notification
// @route   DELETE /api/notifications/:id
// @access  Private
exports.deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'الإشعار غير موجود'
      });
    }

    if (notification.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'ليس لديك صلاحية لحذف هذا الإشعار'
      });
    }

    await notification.deleteOne();

    res.json({
      success: true,
      message: 'تم حذف الإشعار بنجاح'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في حذف الإشعار'
    });
  }
};

// @desc    Get all sent notifications (for admin)
// @route   GET /api/notifications/sent
// @access  Private/Admin
exports.getSentNotifications = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'غير مصرح لك بالوصول'
      });
    }

    const notifications = await Notification.find({ sentBy: req.user.id })
      .populate('user', 'fullName email role')
      .sort({ createdAt: -1 })
      .limit(100);

    if (!notifications || notifications.length === 0) {
      return res.json({
        success: true,
        notifications: []
      });
    }

    // Group by notification details (same title, message, sent at same time)
    const grouped = {};
    notifications.forEach(notif => {
      if (!notif.title || !notif.message) return; // Skip invalid notifications
      
      const dateKey = notif.createdAt ? notif.createdAt.toISOString().split('T')[0] : new Date().toISOString().split('T')[0];
      const key = `${notif.title}-${notif.message}-${dateKey}`;
      
      if (!grouped[key]) {
        grouped[key] = {
          _id: notif._id,
          title: notif.title,
          message: notif.message,
          type: notif.type || 'info',
          priority: notif.priority || 'medium',
          targetType: notif.targetType || 'user',
          targetRole: notif.targetRole || null,
          createdAt: notif.createdAt || new Date(),
          recipients: [],
          viewedCount: 0,
          totalCount: 0
        };
      }
      
      if (notif.user) {
        grouped[key].recipients.push({
          user: {
            _id: notif.user._id,
            fullName: notif.user.fullName,
            email: notif.user.email,
            role: notif.user.role
          },
          isRead: notif.isRead || false,
          readAt: notif.readAt || null
        });
      }
      
      grouped[key].totalCount++;
      if (notif.isRead) {
        grouped[key].viewedCount++;
      }
    });

    res.json({
      success: true,
      notifications: Object.values(grouped)
    });
  } catch (error) {
    console.error('Error in getSentNotifications:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب الإشعارات المرسلة'
    });
  }
};

// @desc    Get notification views
// @route   GET /api/notifications/:id/views
// @access  Private/Admin
exports.getNotificationViews = async (req, res) => {
  try {
    // Get all notifications with same title, message, and sentBy
    const notification = await Notification.findById(req.params.id);
    
    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'الإشعار غير موجود'
      });
    }

    if (notification.sentBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'ليس لديك صلاحية لعرض هذا الإشعار'
      });
    }

    // Get all notifications with same details
    const relatedNotifications = await Notification.find({
      title: notification.title,
      message: notification.message,
      sentBy: notification.sentBy,
      createdAt: {
        $gte: new Date(notification.createdAt.getTime() - 60000), // Within 1 minute
        $lte: new Date(notification.createdAt.getTime() + 60000)
      }
    })
      .populate('user', 'fullName email role')
      .sort({ createdAt: -1 });

    const views = relatedNotifications.map(n => ({
      user: n.user,
      isRead: n.isRead,
      readAt: n.readAt,
      createdAt: n.createdAt
    }));

    res.json({
      success: true,
      notification: {
        title: notification.title,
        message: notification.message,
        targetType: notification.targetType,
        targetRole: notification.targetRole,
        createdAt: notification.createdAt
      },
      totalSent: relatedNotifications.length,
      totalRead: relatedNotifications.filter(n => n.isRead).length,
      views
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'خطأ في جلب مشاهدات الإشعار'
    });
  }
};

