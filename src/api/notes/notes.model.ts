import * as z from "zod";

import { db } from "../../db";
import { WithId } from "mongodb";

export const Note = z.object({
  title: z.string().min(1),
  content: z.string().min(0),
});

export type Note = z.infer<typeof Note>;

export type NoteWithId = WithId<Note>;

export const Notes = db.collection<Note>("notes");
