import z from "zod";

export const ArtistSchema = z.object({
name: z.string({ required_error: "Name is required!"}).min(3, "Minimum 3 character is required !"),
dob: z.string({ required_error: "Date of birth is required !"}),
first_Release_year: z.string({ required_error: "First release date is required !"}),
total_albums : z.number({required_error: "Total album is required !"}),
address: z.string({required_error: "Address is required !"}).min(3, "Minimum 3 character is required!"),
created_by: z.number({required_error: "Created By field is required !"}),
user_id: z.number({required_error: "User ID is required!"})
})


// id                 Int      @id @default(autoincrement())
//   name               String
//   gender             Gender   @default(MALE)
//   dob                DateTime
//   first_Release_year DateTime
//   total_albums       Int
//   address            String
//   created_by         Int
//   user_id            Int
//   created_at         DateTime @default(now())
//   updated_at         DateTime @updatedAt

//   user User @relation(fields: [created_by], references: [id])