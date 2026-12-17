import Button from "../../../../shared/components/Button";
import FormField from "../../../../shared/components/FormField";
import Input from "../../../../shared/components/Input";
import AuthHeader from "../AuthHeader";
import GoToLoginArrow from "../../../../assets/icons/GoToLoginArrow.svg?react";
import z from "zod";
import { useForm } from "react-hook-form";
import { resetPassword } from "../../api/resetPassword";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import useCountdown from "../../hooks/useCountdown";
import EmailSendIcon from "../../../../assets/icons/EmailSendIcon.svg?react";
import { Link } from "react-router";
import { getCookie } from "../../utils/getFromCookies";
export default function ForgotPassword() {
  const [isSent, setIsSent] = useState(getCookie("isSent") === "true");
  const [sendTimes, setsendTimes] = useState(
    parseInt(getCookie("sendingTimes") ?? "0"),
  );
  const { secondsBeforeResend, start, minutes, seconds } = useCountdown();

  const schema = z.object({
    email: z.email(),
  });
  const maxSendingTimes = 3;
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) });
  const onSubmit = async (data: { email: string }) => {
    try {
      await resetPassword(data.email);
      setIsSent(true);
      document.cookie = "isSent=true; max-age=3600; path=/";
      setsendTimes((prev) => prev + 1);
      document.cookie = `sendingTimes=${sendTimes + 1}; max-age=3600; path=/`;
      start(30);
    } catch (error) {
      setError("root", { message: (error as Error).message });
    }
  };
  return (
    <div className="min-h-screen rounded-lg border bg-ink-50">
      <AuthHeader />
      <form
        className="mx-auto mt-[60.88px] w-fit border-[#C3C6D64D] bg-canvas-alt p-10"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="max-md:text-center">
          <h2 className="truncate-[-0.4px] text-[30px] font-semibold text-navy-700 max-md:text-[24px]">
            Forgot password?
          </h2>
          <p className="text-[14px] text-ink-700">
            No worries, we'll send you reset instructions.
          </p>
        </div>

        <div className="mt-8">
          <FormField htmlFor="email" label="Email Address">
            <Input
              placeholder="Enter your email"
              className="h-12 w-full rounded-sm bg-brand-100 px-4 pt-3.5 pb-2.5 placeholder:font-['Inter'] placeholder:text-[16px] placeholder:font-normal placeholder:text-ink-400"
              {...register("email")}
            />
          </FormField>
          {errors.email && <p>{errors.email.message}</p>}
          <div className="flex flex-col">
            <Button
              label={` ${isSubmitting ? "Sending..." : secondsBeforeResend > 0 || sendTimes >= maxSendingTimes || sendTimes >= 1 ? "Resend" : "Send Reset Link"}`}
              style={`mt-6 text-canvas-alt font-bold disabled:cursor-default ${(secondsBeforeResend > 0 || sendTimes >= maxSendingTimes) && "bg-none bg-ink-300"}`}
              disabled={
                isSubmitting ||
                secondsBeforeResend > 0 ||
                sendTimes >= maxSendingTimes
              }
            />
            {isSent && (
              <div className="mt-6 max-w-91.5 rounded-sm bg-success-lighter/30 p-4">
                <div className="flex items-start gap-3">
                  <EmailSendIcon className="size-7" />
                  <p className="text-success-dark">
                    If an account exists with this email, we've sent a password
                    reset link.
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-success-dark/10 pt-3">
                  <p className="text-[11px] text-[#00523599]">
                    Didn't receive email?
                  </p>

                  <p className="text-[11px] font-bold text-navy-700">
                    {sendTimes >= 3
                      ? "No more resend attempts"
                      : secondsBeforeResend > 0
                        ? `Resend in ${minutes}:${seconds}`
                        : "You can resend now"}{" "}
                    - {maxSendingTimes - sendTimes > 0 && "left"}
                  </p>
                </div>
              </div>
            )}
            <Link
              to="/login"
              className="mt-6 flex items-center justify-center gap-0.5 text-[14px] text-navy-700"
            >
              <GoToLoginArrow /> Back to log in
            </Link>
          </div>
        </div>
        {errors.root && (
          <p className="text-[10px] text-error">{errors.root.message}</p>
        )}
      </form>
    </div>
  );
}
