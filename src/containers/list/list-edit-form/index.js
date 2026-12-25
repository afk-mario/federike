import PropTypes from "prop-types";
import { useForm } from "react-hook-form";
import { useQueryClient } from "@tanstack/react-query";

import { useUpdateList, useInvalidateListUpdate } from "api/lists";

import "./styles.css";

function ListEditForm({ listId, title, exclusive, onSuccess, children }) {
  const supportsExclusive = typeof exclusive === "boolean";
  const { register, handleSubmit } = useForm();
  const queryClient = useQueryClient();
  const invalidate = useInvalidateListUpdate();
  const mutation = useUpdateList({
    config: {
      onMutate: async (variables) => {
        await queryClient.cancelQueries({
          queryKey: ["lists"],
        });

        await queryClient.cancelQueries({
          queryKey: ["list", variables.listId],
        });

        const prevList = queryClient.getQueryData(["list", variables.listId]);

        const prevLists = queryClient.getQueryData(["lists"]);

        queryClient.setQueryData(["list", variables.listId], (old) => ({
          ...old,
          title: variables.title,
          exclusive: variables.exclusive,
        }));

        queryClient.setQueryData(["lists"], (old) =>
          old.map((item) => {
            if (item.id === variables.listId) {
              return {
                ...item,
                title: variables.title,
                exclusive: variables.exclusive,
              };
            }
            return {
              ...item,
            };
          })
        );
        return { prevLists, prevList };
      },
      onError: (error, variables, context) => {
        queryClient.setQueryData(["list", variables.listId], context?.prevList);
        queryClient.setQueryData(["lists"], context?.prevLists);
      },
      onSettled: (res, context, variables) => {
        invalidate({ listId: variables.listId });
        onSuccess();
      },
    },
  });

  const onSubmit = (variables) => {
    mutation.mutate({
      listId,
      title: variables.title,
      exclusive: supportsExclusive ? variables.exclusive : undefined,
    });
  };

  return (
    <form
      className="c-list-edit-form | stack"
      onSubmit={handleSubmit(onSubmit)}
    >
      <input
        name="title"
        type="text"
        defaultValue={title}
        placeholder="List title"
        {...register("title")}
      />
      {supportsExclusive ? (
        <label className="c-list-edit-form-exclusive | cluster">
          <input
            name="exclusive"
            type="checkbox"
            defaultChecked={exclusive}
            {...register("exclusive")}
          />
          <span>Hide members in Home</span>
        </label>
      ) : null}
      <footer className="c-list-edit-form-footer | cluster">
        {children}
        <button type="submit" disabled={mutation.isLoading}>
          save
        </button>
      </footer>
    </form>
  );
}

ListEditForm.propTypes = {
  listId: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  exclusive: PropTypes.bool,
  onSuccess: PropTypes.func,
  children: PropTypes.node,
};

ListEditForm.defaultProps = {
  exclusive: undefined,
  onSuccess: () => {},
  children: null,
};

export default ListEditForm;
