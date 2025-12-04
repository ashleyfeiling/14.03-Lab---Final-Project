var express = require('express');
var router = express.Router();

/* GET comments page. */
router.get('/', function(req, res, next) {
  try {
    req.db.query('SELECT * FROM comments ORDER BY created_at DESC;', (err, results) => {
      if (err) {
        console.error('Error fetching comments:', err);
        return res.render('comments', { 
          title: 'Comments',
          currentPage: 'comments',
          comments: [],
          error: 'Unable to load comments at this time.'
        });
      }
      res.render('comments', { 
        title: 'Comments',
        currentPage: 'comments',
        comments: results,
        success: req.query.success === 'true'
      });
    });
  } catch (error) {
    console.error('Error fetching comments:', error);
    res.render('comments', { 
      title: 'Comments',
      currentPage: 'comments',
      comments: [],
      error: 'An error occurred while loading comments.'
    });
  }
});

/* POST new comment. */
router.post('/', function(req, res, next) {
  const { name, email, message } = req.body;
  
  // Basic validation
  if (!name || !message) {
    return res.render('comments', {
      title: 'Comments',
      currentPage: 'comments',
      comments: [],
      error: 'Name and message are required.'
    });
  }
  
  try {
    req.db.query(
      'INSERT INTO comments (name, email, message) VALUES (?, ?, ?);',
      [name, email || null, message],
      (err, results) => {
        if (err) {
          console.error('Error adding comment:', err);
          return res.render('comments', {
            title: 'Comments',
            currentPage: 'comments',
            comments: [],
            error: 'Unable to submit comment. Please try again.'
          });
        }
        console.log('Comment added successfully:', results);
        // Redirect to comments page with success message
        res.redirect('/comments?success=true');
      }
    );
  } catch (error) {
    console.error('Error adding comment:', error);
    res.render('comments', {
      title: 'Comments',
      currentPage: 'comments',
      comments: [],
      error: 'An error occurred while submitting your comment.'
    });
  }
});

module.exports = router;
