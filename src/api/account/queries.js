export async function getVerifyCredentails({ client }) {
  return client.get(`accounts/verify_credentials`);
}

export async function getRelationship({ client, accountId }) {
  const { data } = await client.get(`accounts/relationships`, {
    params: { id: [accountId] },
  });

  return data[0];
}
