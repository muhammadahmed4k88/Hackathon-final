// task controller.js

const Appointment = require('../models/Appointment');

exports.createAppointment = async (req, res) => {
    try{
        const newAppointment = new Appointment(req.body);
        const savedAppointment = await newAppointment.save();
        res.status(200).json(savedAppointment);
    }catch(err){
        res.status(500).json({message : err.message});

    }

};

exports.getAppointments = async (req , res)=>{
    try{
        const tasks = await Appointment.find();
        res.status(200).json(tasks);
    }catch(err){
        res.status(500).json({message : err.message});
    }
}

exports.updateAppointment = async (req , res)=>{
    try {
        const updatedAppointment = await Appointment.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )
        res.status(200).json(updatedAppointment);
    }catch(err){
        res.status(500).json({message : err.message});
    }
}


exports.deleteAppointment = async (req , res)=>{
    try {
        const deletedAppointment = await Appointment.findByIdAndDelete(
            req.params.id
        )
        res.status(200).json(deletedAppointment);
    }catch(err){
        res.status(500).json({message : err.message});
    }
}