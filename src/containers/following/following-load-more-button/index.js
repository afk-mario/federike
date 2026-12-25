import PropTypes from "prop-types";
import { useGetFollowing } from "api/following";

import "./styles.css";

function FollowingLoadMoreButton({ accountId }) {
  const { hasNextPage, isFetchingNextPage, fetchNextPage } = useGetFollowing({
    accountId,
    config: {
      enabled: accountId != null,
    },
  });

  if (!hasNextPage) return null;

  return (
    <button
      className="c-following-load-more-button"
      type="button"
      disabled={isFetchingNextPage}
      onClick={fetchNextPage}
    >
      {isFetchingNextPage ? "Loading more" : "Load more"}
    </button>
  );
}

FollowingLoadMoreButton.propTypes = {
  accountId: PropTypes.string,
};

FollowingLoadMoreButton.defaultProps = {
  accountId: null,
};

export default FollowingLoadMoreButton;
