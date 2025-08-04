import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../../../prisma/PrismaClient";
import { ArtistSchema } from "../ArtistSchema";

interface Props {
  params: {
    artist_id: string;
  };
}

interface Artist {
  name: string;
  dob: Date;
  first_Release_year: Date;
  total_albums: number;
  address: string;
  created_by: number;
  user_id: number;
}

export async function GET(
  request: NextRequest,
  { params: { artist_id } }: Props
) {
  console.log(artist_id);
  const artist = await prisma.artist.findUnique({
    where: {
      id: parseInt(artist_id),
    },
  });

  if (!artist) {
    return NextResponse.json(
      { error: "Artist Not Found!" },
      {
        status: 200,
      }
    );
  }
  return NextResponse.json({ data: artist }, { status: 200 });
}

export async function PUT(
  request: NextRequest,
  { params: { artist_id } }: Props
) {
  const reqData: Artist = await request.json();

  //Run query to find Artist
  const artist = await prisma.artist.findUnique({
    where: {
      id: parseInt(artist_id),
    },
  });

  //if not found  return not found error

  if (!artist) {
    return NextResponse.json({ error: "Artist Not Found !" }, { status: 404 });
  }

  //validation data
  const validation = ArtistSchema.safeParse(reqData);
  if (!validation.success) {
    return NextResponse.json(
      {
        error: validation.error.errors,
      },
      {
        status: 400,
      }
    );
  }

  //update artist data
  const updatedArtist = await prisma.artist.update({
    where: {
      id: artist.id,
    },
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

  return NextResponse.json(
    { updatedData: updatedArtist },
    {
      status: 200,
    }
  );
}

//delete api
export async function DELETE(
  request: NextRequest,
  { params: { artist_id } }: Props
) {
  //run find query by id
  const artist = await prisma.artist.findUnique({
    where: {
      id: parseInt(artist_id),
    },
  });

  //check artist
  if (!artist) {
    return NextResponse.json(
      {
        error: "Artist Not Found",
      },
      { status: 404 }
    );
  }

  //delete user
  const deletedArtist = await prisma.artist.delete({
    where: {
      id: parseInt(artist_id),
    },
  });

  return NextResponse.json(
    {
      deletedArtist,
      msg: "User deleted successfully!",
    },
    {
      status: 200,
    }
  );
}
