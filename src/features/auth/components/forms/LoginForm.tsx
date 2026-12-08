import { useForm } from "react-hook-form";
import Button from "../../../../shared/components/Button";
import FormField from "../../../../shared/components/FormField";
import Input from "../../../../shared/components/Input";
import AuthHeader from "../AuthHeader";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { apiClient } from "../../../../shared/lib/apiClient";
import { Link, useNavigate } from "react-router";

export default function LoginForm() {
  const LoginSchema = z.object({
    email: z.string().min(1, "email is required").email("invalid email"),
    password: z.string().min(1, "Password is required"),
    rememberMe: z.boolean().optional(),
  });
  type LoginForm = z.infer<typeof LoginSchema>;
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(LoginSchema) });
  const navigate = useNavigate();
  const onSubmit = async (data: LoginForm) => {
    try {
      const body = { email: data.email, password: data.password };
      const response = await apiClient(
        "/auth/v1/token?grant_type=password",
        "POST",
        body,
      );

      const maxAge = data.rememberMe ? "; max-age=2592000" : "";

      document.cookie = `access_token=${response.access_token}; max-age=${response.expires_in}; path=/`;
      document.cookie = `refresh_token=${response.refresh_token}${maxAge}; path=/`;
      document.cookie = `user_name=${encodeURIComponent(response.user.user_metadata.name)}${maxAge}; path=/`;
      document.cookie = `job_title=${encodeURIComponent(response.user.user_metadata.job_title ?? "")}${maxAge}; path=/`;
      navigate("/projects");
    } catch (error) {
      setError("root", { message: "Invalid email or password" });
    }
  };
  return (
    <div className="">
      <AuthHeader />
      <div className="mx-auto mt-36.75 mb-20 w-120 p-12 shadow-sm">
        <header className="flex w-fit flex-col justify-center">
          <h2 className="w-full text-center text-[30px] font-semibold text-navy-700">
            Welcome Back
          </h2>
          <p className="mt-2 w-fit text-center text-[14px] text-ink-600">
            Please enter your details to access your workspace
          </p>
        </header>

        <form
          className="mt-10 flex w-full flex-col gap-6"
          onSubmit={handleSubmit(onSubmit)}
        >
          <FormField
            htmlFor="email"
            label="Email"
            className=""
            error={errors.email?.message}
          >
            <Input
              {...register("email")}
              placeholder="yourname@company.com"
              className="h-12 w-full rounded-sm bg-brand-100 px-4 pt-3.5 pb-2.5 placeholder:font-['Inter'] placeholder:text-[16px] placeholder:font-normal placeholder:text-ink-400"
            />
          </FormField>

          <FormField
            htmlFor="password"
            label="Password"
            error={errors.password?.message}
            className=""
          >
            <Input
              {...register("password")}
              type="password"
              placeholder="Password"
              className="h-12 w-full rounded-sm bg-brand-100 px-4 pt-3.5 pb-2.5 placeholder:font-['Inter'] placeholder:text-[16px] placeholder:font-normal placeholder:text-ink-400"
            />
          </FormField>

          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <input type="checkbox" {...register("rememberMe")} />
              <label className="font-medium text-ink-700">Remember Me</label>
            </div>

            <p className="font-medium text-navy-700">Forgot Password?</p>
          </div>

          <Button
            label="Log In"
            style="text-canvas-alt font-bold rounded-lg"
            disabled={isSubmitting}
          />
        </form>
        {errors.root && (
          <p className="text-sm text-error">{errors.root.message}</p>
        )}
        <p className="mt-16.5 text-center text-[14px] text-ink-600">
          Don't have an account?{" "}
          <Link
            to="/sign-up"
            className="cursor-pointer font-semibold text-navy-700"
          >
            {" "}
            Sign Up?
          </Link>
        </p>
      </div>
    </div>
  );
}
