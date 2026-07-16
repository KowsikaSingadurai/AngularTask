const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect('mongodb://localhost:27017/jobportal')
.then(async () => {

    console.log("MongoDB Connected for seeding");

    const adminExists = await User.findOne({ email: 'admin@gmail.com' });

    if (!adminExists) {

        await User.create({
            name: 'Admin',
            email: 'admin@gmail.com',
            password: '123456',
            role: 'admin'
        });

        console.log(" Admin Created Successfully");
    } else {
        console.log(" Admin already exists");
    }

    process.exit();

})
.catch(err => {
    console.log(err);
});