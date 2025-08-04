import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../../../prisma/PrismaClient";
import { MusicSchema } from "../MusicSchema";

interface Props {
  params: {
    music_id: number;
  };
}

interface Music {
  title: string;
  album: string;
  artist_id: number;
  Genre: string;
}

export async function GET(
  request: NextRequest,
  { params: { music_id } }: Props
) {
  const music = await prisma.music.findUnique({
    where: {
      id: parseInt(music_id),
    },
  });

  if (!music) {
    return NextResponse.json(
      {
        error: "Music not found !",
      },
      {
        status: 200,
      }
    );
  }

  return NextResponse.json(
    {
      data: music,
    },
    {
      status: 200,
    }
  );
}

export async function PUT(
  request: NextRequest,
  { params: { music_id } }: Props
) {
  const reqData: Music = await request.json();

  //Run query to find music
  const music = await prisma.music.findUnique({
    where: {
      id: parseInt(music_id),
    },
  });

  //if not found return not found error

  if (!music) {
    return NextResponse.json(
      {
        error: "Music Not Found !",
      },
      {
        status: 404,
      }
    );
  }

  //validation data
  const validation = MusicSchema.safeParse(reqData);
  if(!validation.success){
    return NextResponse.json (
      { error: validation.error.errors },
      { status: 400 }
    )
  }

  // update user data
  const updatedMusic = await prisma.user.update({
    where: {
      id: music.id,
    },
    data: {
      title: reqData.title,
      album: reqData.album,
      artist_id: reqData.artist_id,
      Genre: reqData.Genre,
    },
  });

  //return updated music data
  return NextResponse.json(
    { updatedData: updatedMusic },
    {
      status: 200,
    }
  );
}

//delete route
export async function DELETE(
  request: NextRequest,
  { params: { music_id } }: Props
) {
  //run find query by id
  const music = await prisma.music.findUnique({
    where: {
      id: parseInt(music_id),
    },
  });

  //check user
  if (!user) {
    return NextResponse.json({ error: "Music not found!" }, { status: 404 });
  }

  //delete music
  const deletedMusic = await prisma.music.delete({
    where: {
      id: parseInt(music_id),
    },
  });

  //return response
  return NextResponse.json(
    {
      deletedMusic,
      msg: "Music deleted successfully!",
    },
    {
      status: 200,
    }
  );
}
