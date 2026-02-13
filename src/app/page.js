"use client"
import { Button, Card, Field, Input, Stack } from "@chakra-ui/react"
import { useState } from "react";
import { useRouter } from "next/navigation";


export default function Home() {
  const[show, setShow] = useState(false)
  const[email, setEmail] = useState("")
  const[password, setPassword] = useState("")
  const router = useRouter()

  const enter = () => {
    fetch('https://dummyjson.com/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: 'emilys',
        password: 'emilyspass',
        expiresInMins: 100, // optional, defaults to 60
      }),
    })
    .then((res)=>{
      res.json();
      if (res){
        router.push("./dashboard")
      }
    })
    .then(console.log);

  }
  
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-red-800">
      {show ? 
      <Card.Root maxW="lg" className="w-full max-w-lg backdrop-blur-lg bg-white/10 border border-white/20 shadow-xl">
    <Card.Header>
      <Card.Title className="w-full text-center !text-3xl text-red-600">ورود به سیستم</Card.Title>
      <Card.Description className="w-full text-center !text-xl !text-red-400">
        لطفا برای ورود به سیستم کلیه فیلدها را پر نمایید.
      </Card.Description>
    </Card.Header>
    <Card.Body>
      <Stack gap="4" w="full">
        <Field.Root>
          <Field.Label>پست اکترونیکی</Field.Label>
          <Input className="bg-white/20 text-white border-none" onChange={(e)=>setEmail(e.target.value)} value="emilys"/>
        </Field.Root>
        <Field.Root>
          <Field.Label>کلمه عبور</Field.Label>
          <Input className="bg-white/20 text-white border-none" onChange={(e)=>setPassword(e.target.value)} value="emilyspass"/>
        </Field.Root>
      </Stack>
      <Stack className="mt-5 items-start"> 
        <Button variant="text" onClick={()=>setShow(false)}>ثبت نام در سیستم</Button>
      </Stack>
    </Card.Body>
    <Card.Footer justifyContent="flex-end">
      <Button variant="outline">کنسل</Button>
      <Button variant="solid" onClick={enter}>ورود به سیستم</Button>
    </Card.Footer>
        </Card.Root>
      :
      <Card.Root maxW="lg" className="w-full max-w-lg backdrop-blur-lg bg-white/10 border border-white/20 shadow-xl">
    <Card.Header>
      <Card.Title className="w-full text-center !text-3xl text-red-600">ثبت نام</Card.Title>
      <Card.Description className="w-full text-center !text-xl !text-red-400">
        لطفا برای ثبت نام کلیه فیلدها را پر نمایید.
      </Card.Description>
    </Card.Header>
    <Card.Body>
      <Stack gap="4" w="full">
        <Field.Root>
          <Field.Label>نام و نام خانوادگی</Field.Label>
          <Input className="bg-white/20 text-white placeholder-white/70 border-none"/>
        </Field.Root>
        <Field.Root>
          <Field.Label>پست اکترونیکی</Field.Label>
          <Input className="bg-white/20 text-white border-none"/>
        </Field.Root>
        <Field.Root>
          <Field.Label>شماره موبایل</Field.Label>
          <Input className="bg-white/20 text-white border-none"/>
        </Field.Root>
        <Field.Root>
          <Field.Label>کلمه عبور</Field.Label>
          <Input className="bg-white/20 text-white border-none" />
        </Field.Root>
      </Stack>
      <Stack className="mt-5 items-start"> 
        <Button variant="text" onClick={()=>setShow(true)}>ورود به سیستم</Button>
      </Stack>
    </Card.Body>
    <Card.Footer justifyContent="flex-end">
      <Button variant="outline">کنسل</Button>
      <Button variant="solid">ثبت نام</Button>
    </Card.Footer>
        </Card.Root>
      }
        
    </div>
  );
}
