import { rooms } from "@/app/data/roomsPageData";

/** A room as listed in roomsPageData. */
export type Room = (typeof rooms)[number];

/** The room for a URL id ("3"), or undefined for an unknown id. */
export const findRoom = (id: string): Room | undefined =>
  rooms.find((room) => String(room.id) === id);

export const getRoomPath = (room: Pick<Room, "id">) => `/rooms/${room.id}`;

/** The room's gallery photos, or its cover photo when it has none. */
export const getRoomPhotos = (room: Room): string[] =>
  room.images?.length > 0 ? room.images : [room.image];

/** Other rooms suggested under "Find another place to belong". */
export const getRelatedRooms = (room: Room, count = 4): Room[] =>
  rooms.filter((item) => item.id !== room.id).slice(0, count);
