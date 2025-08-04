// model Music {
//   id         Int      @id @default(autoincrement())
//   title      String
//   album      String
//   artist_id  Int
//   Genre      Genre    @default(CLASSIC)
//   created_at DateTime @default(now())
//   updated_at DateTime @updatedAt
//   artist     Artist   @relation(fields: [artist_id], references: [id])
// }

import z from "zod";

export const MusicSchema = z.object({
  title: z.string({ required_error: "Title is required!"}).min(3, "Minimum 3 character is required !"),
  album: z.string({ required_error: "Album is required!"}).min(3, "Minumum 3 character is required! "),
  artist_id: z.number({ required_error: "Artist_id is required!"}),
  Genre: z.string({ required_error: "Genre is required!"}),

})
