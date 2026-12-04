// M15: the scene calls the workspace uses. A stored project goes to project-store.js. A sample goes to its in-memory session (sample-session.js).
// project-store.js itself still refuses every change to a sample; only the page uses this file. No page, no storage, no network.
import * as store from './project-store.js?v=C19';
import * as session from './sample-session.js?v=C19';
import { isSampleId } from './data.js?v=C19';

const pick = (id) => (typeof id === 'string' && isSampleId(id) ? session : store);

export const getScene = (id, room) => (isSampleId(id) ? session.getSceneOf(id, room) : store.getScene(id, room));
export const getRoomSize = (id, room) => (isSampleId(id) ? session.getSizeOf(id, room) : store.getRoomSize(id, room));
export const updateScene = (id, room, fn) => pick(id).updateScene(id, room, fn);
export const setRoomSize = (id, room, input) => pick(id).setRoomSize(id, room, input);
export const changePlan = (id, room, input) => pick(id).changePlan(id, room, input);
export const canUndo = (id, room) => pick(id).canUndo(id, room);
export const canRedo = (id, room) => pick(id).canRedo(id, room);
export const undo = (id, room) => pick(id).undo(id, room);
export const redo = (id, room) => pick(id).redo(id, room);
// Throws away the working copy of every room of a sample. Returns true when there was one.
export const resetSample = (id) => ['living', 'bedroom'].map((room) => session.reset(id, room)).some(Boolean);
export const isEdited = (id, room) => isSampleId(id) && session.isEdited(id, room);
