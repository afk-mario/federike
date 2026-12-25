import PropTypes from "prop-types";
import React from "react";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";

import { useGetRelationship, useUpdateAccountNote } from "api/account";

import Message from "components/message";

import "./styles.css";

const MAX_LENGTH = 2000;

function AccountNoteForm({ accountId, onCancel, onSuccess }) {
  const { register, handleSubmit, setFocus, setValue } = useForm();
  const queryClient = useQueryClient();
  const { data, error, isSuccess, isError, isFetching } = useGetRelationship({
    accountId,
    config: { refetchOnReconnect: false },
  });

  const mutation = useUpdateAccountNote({
    config: {
      onSuccess: (res) => {
        queryClient.setQueryData(["relationship", accountId], res.data);
        onSuccess();
      },
    },
  });

  const [isReady, setIsReady] = React.useState(false);

  React.useEffect(() => {
    if (isReady || !isSuccess || isFetching) return;
    setValue("comment", data?.note ?? "");
    setIsReady(true);
  }, [isReady, isSuccess, isFetching, data, setValue]);

  React.useEffect(() => {
    if (isReady) setFocus("comment");
  }, [isReady, setFocus]);

  const isLoadError = !isReady && isError && !isFetching;
  const isLoading = !isReady && !isLoadError;

  const onSubmit = ({ comment }) => {
    mutation.mutate({ accountId, comment });
  };

  return (
    <form
      className="c-account-note-form | stack"
      onSubmit={handleSubmit(onSubmit)}
    >
      <label className="c-account-note-form-label | stack">
        <span>Note</span>
        <textarea
          className="redacted"
          rows={4}
          maxLength={MAX_LENGTH}
          placeholder={isLoading ? "Loading..." : "Only visible to you"}
          disabled={!isReady}
          aria-busy={isLoading}
          {...register("comment")}
        />
      </label>
      {isLoadError ? (
        <Message data-type="danger" role="alert">
          <p>Failed to load the note: {error.message}</p>
        </Message>
      ) : null}
      {mutation.isError ? (
        <Message data-type="danger" role="alert">
          {mutation.error.response?.status === 403 ? (
            <p>
              Federike needs a new permission to save notes. Log out and log in
              again to grant it.
            </p>
          ) : (
            <p>Failed to save the note: {mutation.error.message}</p>
          )}
        </Message>
      ) : null}
      <footer className="c-account-note-form-footer | cluster">
        <button type="button" onClick={onCancel}>
          cancel
        </button>
        <button type="submit" disabled={!isReady || mutation.isLoading}>
          save
        </button>
      </footer>
    </form>
  );
}

AccountNoteForm.propTypes = {
  accountId: PropTypes.string.isRequired,
  onCancel: PropTypes.func,
  onSuccess: PropTypes.func,
};

AccountNoteForm.defaultProps = {
  onCancel: () => {},
  onSuccess: () => {},
};

export default AccountNoteForm;
