import { useMockData } from "@/lib/mock-data";

export type LoginPayload = {
  email: string;
  password: string;
};

export async function loginWithSanctum(payload: LoginPayload) {
  if (useMockData) {
    return {
      user: {
        id: "usr-001",
        name: "Azahari Zaman",
        email: payload.email,
      },
      mode: "mock" as const,
    };
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api";

  await fetch(apiUrl.replace(/\/api$/, "/sanctum/csrf-cookie"), {
    credentials: "include",
  });

  const response = await fetch(`${apiUrl}/login`, {
    method: "POST",
    credentials: "include",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error("Unable to sign in with the provided credentials.");
  }

  return response.json();
}
