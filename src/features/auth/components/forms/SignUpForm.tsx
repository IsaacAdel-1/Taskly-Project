import FormField from "../../../../shared/components/FormField";
import Input from "../../../../shared/components/Input";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Checked from "../../../../assets/icons/checked.svg?react";
import Circle from "../../../../assets/icons/circle.svg?react";
import { apiClient } from "../../../../shared/lib/apiClient";

// import { useNavigate } from "react-router";
import { toast } from "sonner";
import AuthHeader from "../AuthHeader";
import Button from "../../../../shared/components/Button";
import { Link } from "react-router";

export default function SignUpForm() {
  const signUpSchema = z
    .object({
      name: z
        .string()
        .min(1, "name is required")
        .min(3, "minimum 3 characters")
        .max(50, "maximum 50 characters")
        .regex(/^[\p{L}\p{M}]+( [\p{L}\p{M}]+)*$/u, "Letters only"),
      email: z.string().min(1, "email is required").email("invalid email"),
      jobTitle: z.string().optional(),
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
  // const navigate = useNavigate();
  type SignUpForm = z.infer<typeof signUpSchema>;
  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignUpForm>({
    resolver: zodResolver(signUpSchema),
  });

  const password = watch("password") ?? "";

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
  const onSubmit = async (data: SignUpForm) => {
    try {
      const body = {
        email: data.email,
        password: data.password,
        data: {
          name: data.name,

          ...(data.jobTitle && { job_title: data.jobTitle }),
        },
      };
      await apiClient("/auth/v1/signup", "POST", body);
      // navigate("/login");
      toast.success("Account created successfully");
    } catch (error) {
      setError("root", { message: (error as Error).message });
      toast.error(errors.root?.message);
    }
  };
  return (
    <div className="">
      <AuthHeader />
      <div className="flex flex-col items-center justify-center">
        <form
          className="mt-4 px-12 pt-12 pb-4 shadow-sm max-md:max-w-97.5 max-md:px-6"
          onSubmit={handleSubmit(onSubmit)}
        >
          <div className="flex flex-col gap-2 px-17.5 pb-10">
            <p className="text-[30px] font-semibold text-navy-700">
              Create your workspace
            </p>
            <p className="text-[14px] text-ink-600">
              Join the editorial approach to task management.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <FormField
              htmlFor="name"
              label="Name"
              hint="3-50 characters, letters only."
              error={errors.name?.message}
            >
              <Input
                {...register("name")}
                placeholder="Enter your full name"
                className="h-12 w-120 rounded-sm bg-brand-100 px-4 pt-3.5 pb-2.5 placeholder:font-['Inter'] placeholder:text-[16px] placeholder:font-normal placeholder:text-ink-400 max-md:w-85.5"
              />
            </FormField>

            <FormField
              htmlFor="email"
              label="Email"
              error={errors.email?.message}
            >
              <Input
                {...register("email")}
                placeholder="yourname@company.com"
                className="h-12 w-120 rounded-sm bg-brand-100 px-4 pt-3.5 pb-2.5 placeholder:font-['Inter'] placeholder:text-[16px] placeholder:font-normal placeholder:text-ink-400 max-md:w-85.5"
              />
            </FormField>

            <FormField
              htmlFor="jobTitle"
              label="Job Title (Optional)"
              error={errors.jobTitle?.message}
            >
              <Input
                {...register("jobTitle")}
                placeholder="e.g. Project Manager"
                className="h-12 w-120 rounded-sm bg-brand-100 px-4 pt-3.5 pb-2.5 placeholder:font-['Inter'] placeholder:text-[16px] placeholder:font-normal placeholder:text-ink-400 max-md:w-85.5"
              />
            </FormField>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <FormField
                htmlFor="password"
                label="Password"
                error={errors.password?.message}
                className="order-1"
              >
                <Input
                  {...register("password")}
                  type="password"
                  placeholder="Password"
                  className="h-12 w-58 rounded-sm bg-brand-100 px-4 pt-3.5 pb-2.5 placeholder:font-['Inter'] placeholder:text-[16px] placeholder:font-normal placeholder:text-ink-400 max-md:w-85.5"
                />
              </FormField>

              <FormField
                htmlFor="confirmPassword"
                label="Confirm Password"
                error={errors.confirmPassword?.message}
                className="order-3 md:order-2"
              >
                <Input
                  {...register("confirmPassword")}
                  type="password"
                  placeholder="Repeat your password"
                  className="h-12 w-58 rounded-sm bg-brand-100 px-4 pt-3.5 pb-2.5 placeholder:font-['Inter'] placeholder:text-[16px] placeholder:font-normal placeholder:text-ink-400 max-md:w-85.5"
                />
              </FormField>

              <div className="order-2 md:order-3 md:col-span-2">
                <ul className="rounded-lg bg-brand-100 p-4">
                  {requirements.map((r) => (
                    <li className="flex items-center gap-2">
                      {r.met ? <Checked /> : <Circle />}
                      <span className="text-[11px] text-ink-700">
                        {r.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Button
              label="Create Account"
              style="text-canvas-alt font-bold rounded-lg"
              disabled={isSubmitting}
            />
          </div>
          <p className="text-14px mt-8 text-center text-ink-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-[14px] font-semibold text-navy-700"
            >
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
