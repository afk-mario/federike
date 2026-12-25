import { useQuery, useMutation } from "@tanstack/react-query";

import { useFetch } from "lib/fetch";
import { unfollowAccount, updateAccountNote } from "./mutations";

import { getRelationship, getVerifyCredentails } from "./queries";

export function useGetVerifyCredentials(props = {}) {
  const { client } = useFetch();
  const { queryKey = "account", config = {} } = props;

  return useQuery({
    queryKey: [queryKey],
    queryFn: () => getVerifyCredentails({ client }),
    ...config,
  });
}

export function useGetRelationship(props = {}) {
  const { client } = useFetch();
  const { queryKey = "relationship", accountId, config = {} } = props;

  return useQuery({
    queryKey: [queryKey, accountId],
    queryFn: () => getRelationship({ client, accountId }),
    ...config,
  });
}

export function useUnfollowAccount(props = {}) {
  const { config } = props;
  const { client } = useFetch();

  return useMutation({
    mutationFn: ({ accountId }) => unfollowAccount({ client, accountId }),
    ...config,
  });
}

export function useUpdateAccountNote(props = {}) {
  const { config } = props;
  const { client } = useFetch();

  return useMutation({
    mutationFn: ({ accountId, comment }) =>
      updateAccountNote({ client, accountId, comment }),
    ...config,
  });
}
