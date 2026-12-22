import FormField from "../../../../shared/components/FormField";
import Input from "../../../../shared/components/Input";
import AuthLayout from "../AuthLayout";
import Checked from "../../../../assets/icons/checked.svg?react";
import Circle from "../../../../assets/icons/circle.svg?react";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "../../../../shared/components/Button";
import { Link, useNavigate } from "react-router";
import GoToLoginArrow from "../../../../assets/icons/GoToLoginArrow.svg?react";
import { toast } from "sonner";
import updatePassword from "../../api/updatePassword";
import useCountdown from "../../hooks/useCountdown";
import { useEffect, useState } from "react";

export default function ResetPassword() {
  const hash = window.location.hash;
  const params = new URLSearchParams(hash.slice(1));
  const token = params.get("access_token");
  const type = params.get("type");
  const { secondsBeforeResend, start } = useCountdown({
    cookieName: "redirectEndTime",
  });
  const [isUpdated, setIsUpdated] = useState(false);
  const schema = z
    .object({
      password: z
        .string()
        .min(1, "password is required")
        .min(8, "At least 8 characters")
        .max(64, "password maximum should be just 64 characters ")
        .regex(/[A-Z]/, "You must add an uppercase letter")
        .regex(/[a-z]/, "You must add a lowercase letter")
        .regex(/^\S+$/, "No spaces allowed")
        .regex(/[0-9]/, "You must add a number")
        .regex(/[^A-Za-z0-9]/, "You must add a symbol (!@#$...)"),
      confirmPassword: z.string().min(1, "confirm password is required"),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Password should = Confirm password",
      path: ["confirmPassword"],
    });
  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
  });

  const password = watch("password") ?? "";
  const navigate = useNavigate();
  const requirements = [
    {
      label: "At least 8 characters",
      met: password.length >= 8,
    },
    {
      label: "One uppercase, lowercase, and digit",
      met:
        /[A-Z]/.test(password) &&
        /[a-z]/.test(password) &&
        /[0-9]/.test(password),
    },
    {
      label: "One special character",
      met: /[^A-Za-z0-9\s]/.test(password),
    },
  ];
  useEffect(() => {
    if (isUpdated && secondsBeforeResend === 0) {
      navigate("/login");
      toast.success("Password Changed successfuly ");
    }
  }, [secondsBeforeResend, isUpdated]);
  const onSubmit = async (data: {
    password: string;
    confirmPassword: string;
  }) => {
    if (!token) return;
    try {
      await updatePassword({ token, password: data.password });
      setIsUpdated(true);
      start(3);
    } catch (error) {
      setError("root", { message: (error as Error).message });
      toast.error((error as Error).message);
    }
  };
  if (isUpdated) {
    return (
      <AuthLayout
        header="Password Updated"
        p="Your password has been updated successfully. You can now log in"
        headerPosition="center"
      >
        <p>Redirecting to login in {secondsBeforeResend}s...</p>
      </AuthLayout>
    );
  }
  if (!token || type !== "recovery") {
    return (
      <AuthLayout
        header="Reset Password"
        p="Invalid or expired reset link."
        headerPosition="center"
      >
        <Link to="/forgot-password">Request a new link</Link>
      </AuthLayout>
    );
  }
  return (
    <AuthLayout
      header="Create a New Password"
      headerClasses="text-[24px]"
      p="Create a new, strong password to secure your workstation
access."
      pClasses=""
      headerPosition="start"
      FormClasses="md:w-[512px] mt-[126px] px-12.25 pt-[36.25px] pb-[36.75px] max-md:max-w-[342px] max-md:px-[33px] max-md:pt-[33px] max-md:pb-[49px]"
    >
      <form className="mt-9" onSubmit={handleSubmit(onSubmit)}>
        <FormField htmlFor="newPassword" label="New Password">
          <Input
            className="w-full rounded-lg bg-brand-100 px-4 py-2.75 pt-3.25 outline-0"
            placeholder="New Password"
            type="password"
            {...register("password")}
          />
        </FormField>
        {errors.password && <p>{errors.password.message}</p>}
        <FormField
          label="Confirm Password"
          className="mt-6"
          htmlFor="confirmPassword"
        >
          <Input
            className="w-full rounded-lg bg-brand-100 px-4 py-2.75 pt-3.25 outline-0"
            placeholder="Confirm Password"
            type="password"
            {...register("confirmPassword")}
          />
        </FormField>
        {errors.confirmPassword && <p>{errors.confirmPassword.message}</p>}
        <div className="order-2 mt-6 md:order-3 md:col-span-2">
          <ul className="rounded-lg bg-brand-100 p-4">
            {requirements.map((r) => (
              <li className="flex items-center gap-2" key={r.label}>
                {r.met ? <Checked /> : <Circle />}
                <span className="text-[11px] text-ink-700">{r.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <Button
          label="Update Password"
          style="h-13.75 w-full mt-6 rounded-[2px] text-canvas-alt text-[16px] font-bold"
          variant="primary"
          type="submit"
          disabled={isSubmitting}
        />

        <Link
          to="/login"
          className="mt-6 flex items-center justify-center gap-0.5 text-[14px] text-navy-700"
        >
          <GoToLoginArrow /> Back to log in
        </Link>
      </form>
    </AuthLayout>
  );
}
