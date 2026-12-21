"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MoonIcon, SendHorizontal, Sun } from "lucide-react";
import { ReactEventHandler, useRef, useState } from "react";

type Answer = {
  summary: string;
  confidence: number;
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [answer, SetAnswer] = useState<Answer[]>([]);
  const [loading, setLoading] = useState(false);
const [themeChange,setThemeChange] = useState("sun");

  const handleSubmit = async(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    const q = query.trim();
setLoading(true);
try {

const data = await fetch("/api/ask",{
  method:"POST",
  headers:{
    "Content-Type":"application/json",
  },
  body:JSON.stringify({query:q})
})
  if(!data.ok){
    throw new Error("Request failed , please check!")
  }
const jsonData = await data.json(); 
console.log("ALKSDJAsd",jsonData);

const {summary,confidence} = jsonData.result as Answer;
SetAnswer((prev)=>[...prev,{summary,confidence}]);
setQuery("")
} catch (error) {
   console.log(error);

}finally{
  setLoading(false);
}

  }
console.log("lkasjdlkasd",answer);

  return (
<div className="mx-auto min-w-dvh p-10">
  <div className="flex items-center">

  <p className="text-3xl font-bold mx-auto min-w-dvh ">AI Research Assistant</p>
{themeChange === "sun" ? <Sun onClick={()=>setThemeChange("moon")}/> : <MoonIcon onClick={()=>setThemeChange("sun")} />}
  </div>
   <Card className="w-full max-w-sm my-5 mx-auto min-w-dvh h-[600px]">
      <CardHeader>
        <CardTitle>Answers</CardTitle>
        
        </CardHeader>
        </Card>
        <form className="flex gap-5" onSubmit={handleSubmit}>

        <Input className="!py-5 px-2" placeholder="Please enter your question!" value={query} onChange={(e)=>setQuery(e.target.value)}/>
        <Button className="py-5" type="submit">
          <SendHorizontal />
        </Button>
        </form>
</div>

  )

}
