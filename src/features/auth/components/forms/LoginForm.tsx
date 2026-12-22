import { useForm } from "react-hook-form";
import Button from "../../../../shared/components/Button";
import FormField from "../../../../shared/components/FormField";
import Input from "../../../../shared/components/Input";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { apiClient } from "../../../../shared/lib/apiClient";
import { Link, useNavigate } from "react-router";
import { setAuthCookies } from "../../utils/cookies";
import AuthLayout from "../AuthLayout";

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

      setAuthCookies(response, data.rememberMe ?? false);
      navigate("/projects");
    } catch {
      setError("root", { message: "Invalid email or password" });
    }
  };
  return (
    <AuthLayout
      header="Welcome Back"
      p="Please enter your details to access your workspace"
      FormClasses="max-md:max-w-85.5 max-md:px-6 w-120 mt-31.5  "
      headerPosition="center"
    >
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

          <Link to="/forgot-password" className="font-medium text-navy-700">
            Forgot Password?
          </Link>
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
    </AuthLayout>
  );
}
