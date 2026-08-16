import { KEYS, URL_KEYS } from "../Constants";
import type { ChangePasswordPayload, CreateExampleItemPayload, ExampleItem, ForgotPasswordPayload, LoginPayload, LoginResponse, VerifyOtpPayload } from "../Types";
import { Delete, Post, Put } from "./Methods";
import { useMutations } from "./ReactQuery";

export const Mutations = {
  // ************ Auth ***********
  useSignin: () =>
    useMutations<LoginPayload, LoginResponse>([KEYS.AUTH.SIGNIN], (input) => Post(URL_KEYS.AUTH.SIGNIN, input, false)),

  useVerifyOtp: () =>
    useMutations<VerifyOtpPayload, LoginResponse>([KEYS.AUTH.VERIFY_OTP], (input) => Post(URL_KEYS.AUTH.VERIFY_OTP, input, false)),

  useForgotPassword: () =>
    useMutations<ForgotPasswordPayload, void>([KEYS.AUTH.FORGOT_PASSWORD], (input) => Post(URL_KEYS.AUTH.FORGOT_PASSWORD, input, false)),

  useChangePassword: () =>
    useMutations<ChangePasswordPayload, void>([KEYS.AUTH.CHANGE_PASSWORD], (input) => Post(URL_KEYS.AUTH.CHANGE_PASSWORD, input)),

  // ************ Example CRUD ***********
  useCreateExampleItem: () =>
    useMutations<CreateExampleItemPayload, ExampleItem>([KEYS.EXAMPLE.ALL], (input) => Post(URL_KEYS.EXAMPLE.BASE, input)),

  useUpdateExampleItem: (id: string) =>
    useMutations<Partial<CreateExampleItemPayload>, ExampleItem>([KEYS.EXAMPLE.ALL], (input) => Put(`${URL_KEYS.EXAMPLE.BASE}/${id}`, input)),

  useDeleteExampleItem: () =>
    useMutations<string, void>([KEYS.EXAMPLE.ALL], (id) => Delete(`${URL_KEYS.EXAMPLE.BASE}/${id}`)),
};
