import { useState} from "react"

import{ useForm }from "react-hook-form"
export function LoginPage()
{
    const {register,handleSubmit,formState:{isSubmitting,errors}}=useForm({
        defaultValues:{
            name:"",
            email:"",
            githubAccount:"",
        }
    })

    function SubmitSignUp(data){
        console.log(data)
    }

    return(
        <>
            <form onSubmit={handleSubmit(SubmitSignUp)}>

                <label>Name</label>
                <input type="text" name="name" {...register("name",)}/>

                <label>Email</label>
                <input name="email" type="email" {...register("email")}/>

                <label>Github Account</label>
                <input name="gitAccount" type="text" {...register("githubAccount")}/>

                <button type="submit">Submit</button>
            </form>
        </>
    )
}