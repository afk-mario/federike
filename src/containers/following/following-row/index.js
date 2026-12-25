import PropTypes from "prop-types";
import React from "react";
import * as Collapsible from "@radix-ui/react-collapsible";
import { useDrag, useDragLayer } from "react-dnd";
import { getEmptyImage } from "react-dnd-html5-backend";

import AccountNoteForm from "containers/account/account-note-form";
import DisclosureButton from "containers/list/list-row/disclosure-button";

import ListTags from "./lists-tags";
import FollowingRowAvatar from "./avatar";

import "./styles.css";

// TODO: optimize furder
function FollowingRow({
  id,
  url,
  index,
  cursor,
  username,
  display_name: displayName,
  statuses_count: statusesCount,
  last_status_at: lastStatusAt,
  acct,
  avatar,
  note,
  lists,
  isSelected,
  isOpen,
  onItemSelection,
  onItemOpenChange,
  onDragStart,
  onItemFocus,
  onItemBlur,
}) {
  const ref = React.useRef();
  const { isDragging } = useDragLayer(
    (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
    []
  );

  const [, dragRef, preview] = useDrag(
    () => ({
      type: "following",
      item: () => {
        onDragStart({ id, index });
        return {
          id,
          acct,
        };
      },
    }),
    [onDragStart]
  );

  const onClick = React.useCallback(
    (event) => {
      onItemSelection({ event, index, id });
    },
    [onItemSelection, id, index]
  );

  const setOpen = (open) => {
    onItemOpenChange({ id, open });
  };

  const onKeyUp = React.useCallback(
    (event) => {
      if (event.key !== " " || event.target !== event.currentTarget) return;
      event.preventDefault();
      onItemSelection({ event, index, id });
    },
    [onItemSelection, id, index]
  );

  React.useEffect(() => {
    if (cursor === index) {
      ref.current?.focus({ focusVisible: true });
    }
  }, [cursor, index, ref]);

  React.useEffect(() => {
    preview(getEmptyImage(), {
      captureDraggingState: true,
    });
  }, [preview]);

  return (
    <Collapsible.Root
      className="c-following-row-wrapper"
      open={isOpen}
      onOpenChange={setOpen}
      data-open={isOpen}
      data-is-current-cursor={cursor === index}
    >
      <div className="c-following-row-header">
        <Collapsible.Trigger asChild>
          <DisclosureButton title="Note" aria-label={`Note for ${acct}`}>
            <span className="icon" aria-hidden="true">
              {isOpen ? "↓" : "⁝"}
            </span>
          </DisclosureButton>
        </Collapsible.Trigger>
        <button
          type="button"
          ref={ref}
          className="c-following-row | cluster"
          onClick={onClick}
          onKeyUp={onKeyUp}
          onFocus={() => {
            onItemFocus({ index, id });
          }}
          onBlur={() => {
            onItemBlur({ index, id });
          }}
          data-dragging={isDragging && isSelected}
          data-selected={isSelected}
          data-is-current-cursor={cursor === index}
        >
          <div className="c-following-row-content | cluster">
            <FollowingRowAvatar
              accountId={id}
              username={username}
              avatar={avatar}
              note={note}
              statusesCount={statusesCount}
              lastStatusAt={lastStatusAt}
            />
            <div className="c-following-row-info | stack">
              <span className="c-following-row-title | cluster">
                <a
                  className="c-following-row-link"
                  href={url}
                  rel="noreferrer noopener"
                  target="_blank"
                >
                  ↗
                </a>
                <span className="redacted">{displayName}</span>
              </span>
              <span className="c-following-row-subtitle | redacted">
                {acct}
              </span>
              <ListTags lists={lists} />
            </div>
          </div>
          <span className="c-following-row-drag" ref={dragRef}>
            <span className="icon" aria-label="drag handle">
              Ⅲ
            </span>
          </span>
        </button>
      </div>
      <Collapsible.Content className="c-following-row-note">
        <AccountNoteForm
          accountId={id}
          onCancel={() => setOpen(false)}
          onSuccess={() => setOpen(false)}
        />
      </Collapsible.Content>
    </Collapsible.Root>
  );
}

FollowingRow.propTypes = {
  id: PropTypes.string.isRequired,
  url: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
  cursor: PropTypes.number.isRequired,
  username: PropTypes.string.isRequired,
  lists: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
    })
  ).isRequired,
  display_name: PropTypes.string,
  acct: PropTypes.string.isRequired,
  statuses_count: PropTypes.number.isRequired,
  last_status_at: PropTypes.string,
  avatar: PropTypes.string.isRequired,
  note: PropTypes.string,
  isSelected: PropTypes.bool,
  isOpen: PropTypes.bool,
  onItemSelection: PropTypes.func,
  onItemOpenChange: PropTypes.func,
  onDragStart: PropTypes.func,
  onItemFocus: PropTypes.func,
  onItemBlur: PropTypes.func,
};

FollowingRow.defaultProps = {
  display_name: null,
  note: null,
  isSelected: false,
  isOpen: false,
  last_status_at: null,
  onItemSelection: () => {},
  onItemOpenChange: () => {},
  onDragStart: () => {},
  onItemFocus: () => {},
  onItemBlur: () => {},
};

export default FollowingRow;
