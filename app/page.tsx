"use client"
import { HeightAnimation } from "@/components/heightAnimation/HeightAnimation";
import { LoginLinkBtn } from "@/components/loginLinkBtn/LoginLinkBtn";
import { MultiStepForm } from "@/components/MultiStepForm/MultiStepForm";

export default function page() {

  return (
    <div className="flex w-full h-full justify-center items-center gap-10 bg-white">
      {/* <HeightAnimation /> */}
      {/* <LoginLinkBtn /> */}
      <MultiStepForm />
    </div>
  )
}