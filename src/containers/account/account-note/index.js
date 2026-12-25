import PropTypes from "prop-types";

import { useGetRelationship } from "api/account";

import "./styles.css";

const STALE_TIME = 5 * 60 * 1000;

function AccountNote({ accountId }) {
  const { data } = useGetRelationship({
    accountId,
    config: { staleTime: STALE_TIME },
  });

  if (!data?.note) return null;

  return (
    <div className="c-account-note">
      <strong>Note</strong>
      <p className="c-account-note-text | redacted">{data.note}</p>
    </div>
  );
}

AccountNote.propTypes = {
  accountId: PropTypes.string.isRequired,
};

export default AccountNote;
