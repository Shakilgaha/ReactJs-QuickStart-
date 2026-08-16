import { KEYS, URL_KEYS } from "../Constants";
import type { AppQueryOptions, ExampleItem, Params, User } from "../Types";
import { Get } from "./Methods";
import { useQueries } from "./ReactQuery";

export const Queries = {
  // ************ User Profile ***********
  useGetUserProfile: (options?: AppQueryOptions<User>) =>
    useQueries<User>([KEYS.USER.PROFILE], () => Get<User>(URL_KEYS.USER.PROFILE), options),

  useGetUserDropdown: (params?: Params, enabled: boolean = true) =>
    useQueries<User[]>([KEYS.USER.DROPDOWN, params], () => Get<User[]>(URL_KEYS.USER.DROPDOWN, params), { enabled }),

  // ************ Example Items ***********
  useGetExampleItems: (params?: Params, options?: AppQueryOptions<ExampleItem[]>) =>
    useQueries<ExampleItem[]>([KEYS.EXAMPLE.ALL, params], () => Get<ExampleItem[]>(URL_KEYS.EXAMPLE.BASE, params), options),
};
