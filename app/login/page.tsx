import Image from "next/image"
import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div className="flex items-center gap-2 self-center font-medium">
          <div>
            <Image
              src="/images/logo-dark.png"
              alt="Italia Lacrosse"
              width={120}
              height={40}
              className="h-24 w-auto"
            />
          </div>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}
