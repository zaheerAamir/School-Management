import express from "express";
import { addSchoolService, listSchoolsService } from "../service/school.service.js";

/**
  * @param {express.Request} req 
  * @param {express.Response} res 
  * **/
export async function healthCheck(req, res) {
  return res.status(200).json({ "message": "Server is Healthy!!" })
}

/**
  * @param {express.Request} req 
  * @param {express.Response} res 
  * **/
export async function addSchoolController(req, res) {

  try {

    /**
      * @type {School}
      * **/
    const body = req.body

    if (!body || typeof body === "undefined") {
      return res.status(400).json({ "message": "Invalid type undefined. Please add body!" })
    }

    if (typeof body.name !== "string" && !body.name) {
      return res.status(400).json({ "message": "Invalid type name. name is of type string!" })
    }

    if (typeof body.address !== "string" && !body.address) {
      return res.status(400).json({ "message": "Invalid type address. address is of type string!" })
    }

    if (typeof body.lat !== "number" && !body.lat) {
      return res.status(400).json({ "message": "Invalid type lat. lat is of type number!" })
    }

    if (typeof body.long !== "number" && !body.long) {
      return res.status(400).json({ "message": "Invalid type long. long is of type number!" })
    }

    if (body.lat > 90 || body.lat < -90) {
      return res.status(400).json("Invalid Latitude range!!")
    }

    if (body.long > 180 || body.long < -180) {
      return res.status(400).json("Invalid Longitude range!!")
    }

    const createSchool = await addSchoolService(body)
    return res.status(201).json(createSchool)


  } catch (err) {
    return res.status(400).json(err.message)
  }

}

/**
  * @param {express.Request} req 
  * @param {express.Response} res 
  * **/
export async function listSchoolController(req, res) {

  try {
    const { lat, long } = req.query

    const latitude = Number(lat);
    const longitude = Number(long);

    if (isNaN(latitude)) {
      return res.status(400).json("Latitude must be a number");
    }

    if (isNaN(longitude)) {
      return res.status(400).json("Longitude must be a number");
    }

    if (latitude > 90 || latitude < -90) {
      return res.status(400).json("Invalid Latitude range!!")
    }

    if (longitude > 180 || longitude < -180) {
      return res.status(400).json("Invalid Longitude range!!")
    }

    const resp = await listSchoolsService(latitude, longitude)
    return res.status(200).json(resp)

  } catch (err) {
    return res.status(400).json(err.message)
  }
}
