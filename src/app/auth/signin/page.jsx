"use client";
import { Check } from "@gravity-ui/icons";
import {
    Alert,
  Button,
  Description,
  FieldError,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";

import signUpImg from '../../../../public/img/b-02.png'
import Image from "next/image";
import { authClient } from "@/lib/auth-client";
const LogInPage = () => {

    
      const onSubmit = async(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
    
        const userInfo = Object.fromEntries(formData.entries());
    
    
        const { data, error } = await authClient.signIn.email({
        email: userInfo.email, // required
        password: userInfo.password,
        callbackURL: '/' // required
    });
    
    console.log(error);
    if(error){
        alert(error.message)
    }

  
    
      };
    return (
        <>
        
        <div className="container flex flex-row-reverse  justify-center items-center  h-[70vh] bg-gray-100 my-5 rounded-3xl">
             <div className="px-10">
             <Form className="flex w-96 flex-col gap-4" onSubmit={onSubmit} >
               <TextField
                 isRequired
                 name="email"
                 type="email"
                 validate={(value) => {
                   if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                     return "Please enter a valid email address";
                   }
     
                   return null;
                 }}
               >
                 <Label>Email</Label>
                 <Input placeholder="john@example.com" />
                 <FieldError />
               </TextField>
     
               <TextField
                 isRequired
                 minLength={8}
                 name="password"
                 type="password"
                 validate={(value) => {
                   if (value.length < 8) {
                     return "Password must be at least 8 characters";
                   }
                   if (!/[A-Z]/.test(value)) {
                     return "Password must contain at least one uppercase letter";
                   }
                   if (!/[0-9]/.test(value)) {
                     return "Password must contain at least one number";
                   }
     
                   return null;
                 }}
               >
                 <Label>Password</Label>
                 <Input placeholder="Enter your password" />
                 <Description>
                   Must be at least 8 characters with 1 uppercase and 1 number
                 </Description>
                 <FieldError />
               </TextField>
     
               <div className="flex gap-2">
                 <Button type="submit">
                   <Check />
                   Submit
                 </Button>
                 <Button type="reset" variant="secondary">
                   Reset
                 </Button>
               </div>
             </Form>
     
             </div>
     
             {/* SignUp Form Imagee */}
             <div>
              <Image src={signUpImg} alt="Doctor Operation Image" className="h-full object-contain" ></Image>
             </div>
           </div>
        </>
    );
};

export default LogInPage;