import { Response, Request, NextFunction } from "express";
import { ObjectId } from "mongodb";

import { ParamsWithId } from "../../interfaces/ParamsWithId";
import { NoteWithId, Notes, Note } from "./notes.model";

export async function findAll(
  req: Request,
  res: Response<NoteWithId[]>,
  next: NextFunction
) {
  try {
    const notes = await Notes.find().toArray();
    res.json(notes);
  } catch (error) {
    next(error);
  }
}

export async function createOne(
  req: Request<{}, NoteWithId, Note>,
  res: Response<NoteWithId>,
  next: NextFunction
) {
  try {
    const insertResult = await Notes.insertOne(req.body);
    if (!insertResult.acknowledged) throw new Error("Error inserting note.");
    res.status(201);
    res.json({
      _id: insertResult.insertedId,
      ...req.body,
    });
  } catch (error) {
    next(error);
  }
}

export async function findOne(
  req: Request<ParamsWithId, NoteWithId, {}>,
  res: Response<NoteWithId>,
  next: NextFunction
) {
  try {
    const result = await Notes.findOne({
      _id: new ObjectId(req.params.id),
    });
    if (!result?._id) {
      res.status(404);
      throw new Error(`Note with id "${req.params.id}" not found.`);
    }
    res.json(result);
  } catch (error) {
    next(error);
  }
}

export async function updateOne(
  req: Request<ParamsWithId, NoteWithId, Note>,
  res: Response<NoteWithId>,
  next: NextFunction
) {
  try {
    const result = await Notes.findOneAndUpdate(
      {
        _id: new ObjectId(req.params.id),
      },
      {
        $set: req.body,
      },
      {
        returnDocument: "after",
      }
    );
    if (!result?._id) {
      res.status(404);
      throw new Error(`Note with id "${req.params.id}" not found.`);
    }
    res.json(result);
  } catch (error) {
    next(error);
  }
}

export async function deleteOne(
  req: Request<ParamsWithId, {}, {}>,
  res: Response<{}>,
  next: NextFunction
) {
  try {
    const result = await Notes.findOneAndDelete({
      _id: new ObjectId(req.params.id),
    });
    if (!result?._id) {
      res.status(404);
      throw new Error(`Note with id "${req.params.id}" not found.`);
    }
    res.status(204).end();
  } catch (error) {
    next(error);
  }
}
