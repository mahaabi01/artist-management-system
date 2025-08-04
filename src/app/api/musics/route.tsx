import { NextRequest, NextResponse } from "next/server";
import { MusicSchema } from "./MusicSchema";
import prisma from "../../../../prisma/PrismaClient";

interface Music {
  title: string;
  album: string;
  artist_id: number;
  Genre: Genre;
}

//get request
export async function GET(request: NextRequest) {
  const allMusics: Music[] = await prisma.music.findMany();

  return NextResponse.json(
    {
      datas: allMusics,
      total_music: allMusics.length,
    },
    {
      status: 200,
    }
  );
}


//post request
export async function POST(request: NextRequest) {
  const reqData: Music = await request.json();
  console.log(request.json());
  //validation
  const validation = MusicSchema.safeParse(reqData);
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

  //checking existing Music
  const isMusicExist = await prisma.music.findUnique({
    where: {
      title: reqData.title,
    },
  });

  if (isMusicExist) {
    return NextResponse.json(
      {
        error: "Music already exist.",
      },
      {
        status: 400,
      }
    );
  }

  //create music
  const newMusic = await prisma.music.create({
    data: {
      title: reqData.title,
      album: reqData.album,
      artist_id: reqData.artist_id,
      Genre: reqData.Genre,
    },
  });

  //run insert query and sent response inserted data
  return NextResponse.json(
    {
      data: reqData,
      msg: "Music Data",
    },
    {
      status: 200,
    }
  );
}

enum Genre {
  RBN,
  COUNTRY,
  CLASSIC,
  ROCK,
  JAZZ,
}
