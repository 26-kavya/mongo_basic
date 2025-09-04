const mongoose=require('mongoose');
mongoose.connect("mongodb://localhost:27017/testdb")
.then(async() =>{
    const Student = mongoose.model("Student",{name:String,age:Number,city:String},"students");

    await Student.create({name:"Mayuri",age:25,city:"Seoul"});
    await Student.create({name:"Vyuka",age:18,city:"Daegu"});
    await Student.create({name:"Yash",age:28,city:"Bali"});
    await Student.create({name:"Amit",age:30,city:"Japan"});
    await Student.create({name:"Tanvi",age:25,city:"Japan"});
    await Student.create({name:"Ren",age:25,city:"Georgia"});

    const allstudent = await Student.find();
    console.log("All Students",allstudent);

    const students = await Student.find({city:"Japan"});
    console.log("People in Japan:",students);

    const great =await Student.find({age:{$gt:25}});
    console.log("Age greater than or equal to 25:",great);

    const sorts= await Student.find().sort({age:1});
    console.log("Ascending age:",sorts);

    await Student.updateOne({name:"Yash"},{city:"Hyderabad"});
    console.log("Yash city updated");

    await Student.updateOne({name:"Vyuka"},{age:19});
    console.log("Yash age updated");

    await Student.deleteMany({age:{$lt:20}});
    console.log("Deleted Successfully!");

    const newlist = await Student.find();
    console.log("Final List:",newlist);


    await mongoose.disconnect();
})
.catch(err => console.error(err));

     