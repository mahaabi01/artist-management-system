import { NextRequest, NextResponse } from "next/server";
import { UserSchema } from "./UserSchema";
import prisma from "../../../../prisma/PrismaClient";
import bcrypt from "bcrypt";

enum Role {
  USER = "USER",
  ARTIST_MANAGER = "ARTIST_MANAGER",
  ADMIN = "ADMIN",
}

interface User {
  name: string;
  email: string;
  password: string;
  role: Role;
}

export async function GET(request: NextRequest) {
  const allUsers = await prisma.user.findMany();
  console.log(allUsers);
  return NextResponse.json(
    {
      datas: allUsers,
    },
    { status: 200 }
  );
}

export async function POST(request: NextRequest) {
  const reqData: User = await request.json();
  

  //validation: ZOD
  const validation = UserSchema.safeParse(reqData);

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

  //check existing email
  const isuserExist = await prisma.user.findUnique({
    where: {
      email: reqData.email,
    },
  });

  const hashPassword = bcrypt.hashSync(reqData.password, 10);

  if (isuserExist) {
    return NextResponse.json(
      {
        error: "Email already exist.",
      },
      {
        status: 400,
      }
    );
  }

  //create user
  const newUser = await prisma.user.create({
    data: {
      name: reqData.name,
      email: reqData.email,
      password: hashPassword,
      role: reqData.role,
    },
  });
  //run insert query
  // response inserted data

  return NextResponse.json(
    {
      data: newUser,
    },
    {
      status: 200,
    }
  );
}
