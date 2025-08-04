import { NextRequest, NextResponse } from "next/server";
import { ArtistSchema } from "./ArtistSchema";
import prisma from "../../../../prisma/PrismaClient";

interface Artist {
  name: string;
  dob: Date;
  first_Release_year: Date;
  total_albums: number;
  address: string;
  created_by: number;
  user_id: number;
}

//get request
export async function GET(request: NextRequest) {
  const allArtists: Artist[] = await prisma.artist.findMany();

  return NextResponse.json(
    { datas: allArtists, total_data: allArtists.length },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
  const reqData: Artist = await request.json();

  //validation
  const validation = ArtistSchema.safeParse(reqData);
  if (!validation.success) {
    return NextResponse.json(
      { error: validation.error.errors },
      { status: 400 }
    );
  }

  //checking existing user
  const isArtistExist = await prisma.artist.findUnique({
    where: {
      id: reqData.user_id,
    },
  });

  if (isArtistExist) {
    return NextResponse.json(
      {
        error: "User already exist.",
      },
      {
        status: 400,
      }
    );
  }

  //create artist
  const newArtist = await prisma.artist.create({
    data: {
      name: reqData.name,
      dob: reqData.dob,
      first_Release_year: reqData.first_Release_year,
      total_albums: reqData.total_albums,
      address: reqData.address,
      created_by: reqData.created_by,
      user_id: reqData.user_id,
    },
  });

  //run insert query and sent response inserted data
  return NextResponse.json(
    {
      data: reqData,
      msg: "Artist Data",
    },
    {
      status: 200,
    }
  );
}
