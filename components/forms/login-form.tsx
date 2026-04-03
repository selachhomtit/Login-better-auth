"use client"

import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import * as z from "zod"
import { useRouter } from "next/navigation"
import { useState } from "react"

import { signInSocial } from "@/lib/actions/auth-actions"
import { loginAdmin } from "@/lib/simple-auth"

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

const formSchema = z.object({
    email: z.string().email("Invalid email"),
    password: z.string().min(4, "Min 4 characters"),
})

export function LoginForm() {
    const router = useRouter()

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "john@mail.com",
            password: "changeme",
        },
    })

    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState("")

    // ✅ FIXED SUBMIT
    async function onSubmit(data: z.infer<typeof formSchema>) {
        setIsLoading(true)
        setError("")

        try {
            const res = await loginAdmin(data)

            if (!res) {
                throw new Error("Invalid credentials")
            }

            // ✅ CORRECT redirect for client
            router.push("/admin/dashboard")

        } catch (err) {
            setError(err instanceof Error ? err.message : "Login failed")
        } finally {
            setIsLoading(false)
        }
    }

    // ✅ SOCIAL LOGIN
    const handleSocialAuth = async (provider: "google" | "github" | "facebook") => {
        setIsLoading(true)
        setError("")

        try {
            await signInSocial(provider)
        } catch (err) {
            setError(
                `Error with ${provider}: ${
                    err instanceof Error ? err.message : "Unknown error"
                }`
            )
            setIsLoading(false)
        }
    }

    return (
        <Card className="w-full sm:max-w-md">
            <CardHeader>
                <CardTitle>Login Form</CardTitle>
                <CardDescription>
                    Login with your account
                </CardDescription>
            </CardHeader>

            <CardContent>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>

                        {/* EMAIL */}
                        <Controller
                            name="email"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel>Email</FieldLabel>
                                    <Input {...field} placeholder="email" />
                                    {fieldState.error && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                        {/* PASSWORD */}
                        <Controller
                            name="password"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel>Password</FieldLabel>
                                    <Input {...field} type="password" />
                                    {fieldState.error && (
                                        <FieldError errors={[fieldState.error]} />
                                    )}
                                </Field>
                            )}
                        />

                        {/* ERROR MESSAGE */}
                        {error && (
                            <p className="text-sm text-red-500">{error}</p>
                        )}

                        {/* SUBMIT */}
                        <Button type="submit" disabled={isLoading} className="w-full">
                            {isLoading ? "Loading..." : "Sign In"}
                        </Button>

                    </FieldGroup>
                </form>
            </CardContent>

            <FieldSeparator>
                Or continue with
            </FieldSeparator>

            <CardFooter className="flex flex-col gap-2">

                {/* GOOGLE */}
                <Button
                    onClick={() => handleSocialAuth("google")}
                    disabled={isLoading}
                    variant="outline"
                    className="w-full"
                >
                    Google
                </Button>

                {/* GITHUB */}
                <Button
                    onClick={() => handleSocialAuth("github")}
                    disabled={isLoading}
                    variant="outline"
                    className="w-full"
                >
                    GitHub
                </Button>

                {/* ✅ FACEBOOK (ADDED) */}
                <Button
                    onClick={() => handleSocialAuth("facebook")}
                    disabled={isLoading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                    Facebook
                </Button>

            </CardFooter>
        </Card>
    )
}