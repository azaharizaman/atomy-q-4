"use client";

import { useRouter } from "next/navigation";
import * as React from "react";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import { Login03Icon } from "@hugeicons/core-free-icons";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { loginWithSanctum } from "@/lib/auth/sanctum";
import { useMockData } from "@/lib/mock-data";

export default function LoginPage() {
  const router = useRouter();
  const [isPending, startTransition] = React.useTransition();

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      try {
        await loginWithSanctum({
          email: String(formData.get("email")),
          password: String(formData.get("password")),
        });
        toast.success(
          useMockData ? "Signed in with mock authentication." : "Signed in.",
        );
        router.push("/");
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Unable to sign in.",
        );
      }
    });
  }

  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="mb-3 flex size-10 items-center justify-center bg-primary text-primary-foreground">
            <span className="text-sm font-semibold">AQ</span>
          </div>
          <CardTitle>Sign in to Atomy-Q</CardTitle>
          <CardDescription>
            Laravel Sanctum authentication. Mock mode is available for local UI
            development.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  defaultValue="user@example.com"
                  required
                />
              </Field>
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  defaultValue="secret"
                  required
                />
              </Field>
              <Button disabled={isPending} className="w-full">
                <HugeiconsIcon
                  icon={Login03Icon}
                  strokeWidth={2}
                  data-icon="inline-start"
                />
                {isPending ? "Signing in" : "Sign in"}
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
