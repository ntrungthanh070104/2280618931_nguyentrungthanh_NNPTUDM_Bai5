var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
let mongoose = require('mongoose');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// ==========================================
// KẾT NỐI DATABASE MONGOOSE
// Sử dụng 127.0.0.1 thay vì localhost để tránh lỗi ECONNREFUSED
// ==========================================
mongoose.connect('mongodb://127.0.0.1:27017/NNPTUD-S4')
  .then(() => {
    console.log(">>> Đã kết nối MongoDB Local thành công rực rỡ");
  })
  .catch((err) => {
    console.error(">>> Lỗi kết nối MongoDB:", err);
  });

mongoose.connection.on('disconnected', function () {
  console.log(">>> MongoDB đã bị mất kết nối (Disconnected)!");
});


// ==========================================
// KHAI BÁO CÁC ĐƯỜNG DẪN (ROUTES) API
// ==========================================
// ==========================================
// KHAI BÁO CÁC ĐƯỜNG DẪN (ROUTES) API
// ==========================================
app.use('/api/v1/users', require('./routes/users'));      // Thêm dòng này để chạy API User
app.use('/api/v1/roles', require('./routes/roles'));      // Giữ lại 1 dòng cho Role
app.use('/api/v1/products', require('./routes/products'));
app.use('/api/v1/categories', require('./routes/categories'));

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;