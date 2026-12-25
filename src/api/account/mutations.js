export async function unfollowAccount({ client, accountId }) {
  return client.post(`accounts/${accountId}/unfollow`);
}

export async function updateAccountNote({ client, accountId, comment }) {
  return client.post(`accounts/${accountId}/note`, { comment });
}
