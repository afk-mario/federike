import React from "react";
import { useGetVerifyCredentials } from "api/account";

import { FollowingProvider } from "containers/following/following-list/context";

import ListList from "containers/list/list-list";
import ListSort from "containers/list/list-sort";
import { listSortingOptions } from "containers/list/constants";
import ListCreateForm from "containers/list/list-create-form";
import FollowingList from "containers/following/following-list";
import FollowingActions from "containers/following/following-actions";
import FollowingDragLayer from "containers/following/following-drag-layer";
import AccountUnfollowRow from "containers/account/account-unfollow-row";

import Spinner from "components/spinner";

import { ListRouteProvider } from "./context";

import "./styles.css";

function ListsRoute() {
  const [listSort, setListSort] = React.useState(listSortingOptions[0].value);
  const { data, isLoading, isError, error } = useGetVerifyCredentials();

  if (isLoading)
    return (
      <div className="r-lists-loading | border">
        <Spinner />
      </div>
    );
  if (isError) throw error;

  const {
    data: { id: accountId },
  } = data;

  return (
    <ListRouteProvider>
      <FollowingDragLayer />
      <main className="r-lists | wrapper">
        <div className="list-following-wrapper | stack">
          <FollowingProvider accountId={accountId}>
            <FollowingActions accountId={accountId} />
            <FollowingList accountId={accountId} />
          </FollowingProvider>
        </div>
        <div className="list-wrapper | border stack">
          <header className="r-lists-list-header | cluster">
            <h2>Lists</h2>
            <ListSort onChange={setListSort} />
          </header>
          <ListCreateForm />
          <AccountUnfollowRow />
          <ListList sort={listSort} />
        </div>
      </main>
    </ListRouteProvider>
  );
}

export default ListsRoute;
