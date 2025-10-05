import { Router } from "express";

import * as NoteHandlers from "./notes.handler";
import { Note } from "./notes.model";
import { validateRequest } from "../../middlewares";
import { ParamsWithId } from "../../interfaces/ParamsWithId";

const router = Router();

router.get("/", NoteHandlers.findAll);
router.get(
  "/:id",
  [validateRequest({ params: ParamsWithId })],
  NoteHandlers.findOne
);
router.post("/", [validateRequest({ body: Note })], NoteHandlers.createOne);

router.put(
  "/:id",
  validateRequest({
    params: ParamsWithId,
    body: Note,
  }),
  NoteHandlers.updateOne
);

router.delete(
  "/:id",
  validateRequest({
    params: ParamsWithId,
  }),
  NoteHandlers.deleteOne
);

export default router;
