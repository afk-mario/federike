import PropTypes from "prop-types";
import React, { useCallback } from "react";
import { useHotkeys } from "react-hotkeys-hook";
import {
  defaultRangeExtractor,
  useWindowVirtualizer,
} from "@tanstack/react-virtual";

import { useGetFollowing } from "api/following";

import { useListRouteState, useListRouteUpdater } from "routes/lists/context";

import Spinner from "components/spinner";
import Message from "components/message";

import FollowingRow from "../following-row";
import FollowingLoadMoreButton from "../following-load-more-button";

import { useFollowingState } from "./context";

import "./styles.css";

const isTouch = "ontouchstart" in window || navigator.msMaxTouchPoints > 0;
const clamp = (num, min, max) => Math.min(Math.max(num, min), max);
const hotkeyOptions = { preventDefault: true };

function FollowingList({ accountId }) {
  const rowsRef = React.useRef(null);
  const [scrollMargin, setScrollMargin] = React.useState(0);

  const selectedItems = useListRouteState();
  const setSelectedItems = useListRouteUpdater();
  const { sort, items, rawItems } = useFollowingState();
  const [cursor, setCursor] = React.useState(-1);
  const [openIds, setOpenIds] = React.useState(() => new Set());
  const [lastSelectedIndex, setLastSelectedIndex] = React.useState(-1);
  const { isLoading, hasNextPage } = useGetFollowing({
    accountId,
    config: {
      enabled: accountId != null,
    },
  });

  const isDSC = sort.includes("dsc");
  const hasRows = !isLoading && items.length > 0;

  React.useLayoutEffect(() => {
    if (!hasRows) return;
    const { top } = rowsRef.current.getBoundingClientRect();
    setScrollMargin(Math.round(top + window.scrollY));
  }, [hasRows, isDSC, hasNextPage]);

  const getItemKey = React.useCallback((index) => items[index].id, [items]);

  // Keep the open rows mounted
  const rangeExtractor = React.useCallback(
    (range) => {
      const indexes = new Set(defaultRangeExtractor(range));
      if (openIds.size > 0) {
        items.forEach((item, index) => {
          if (openIds.has(item.id)) indexes.add(index);
        });
      }
      return [...indexes].sort((a, b) => a - b);
    },
    [items, openIds]
  );

  const virtualizer = useWindowVirtualizer({
    count: items.length,
    estimateSize: () => 80,
    scrollMargin,
    getItemKey,
    rangeExtractor,
  });

  const handleDragStart = ({ id, index }) => {
    const newItems = new Set(selectedItems);
    setLastSelectedIndex(index);
    if (!newItems.has(id)) {
      newItems.clear();
      newItems.add(id);
    }
    setSelectedItems(newItems);
  };

  const handleItemSelection = React.useCallback(
    ({ id, index, event }) => {
      const { metaKey, shiftKey, ctrlKey, key } = event;
      const isSpace = key === " " && !shiftKey;
      const newItems = new Set(selectedItems);

      if (ctrlKey || metaKey || isTouch || isSpace) {
        if (newItems.has(id)) {
          newItems.delete(id);
        } else {
          newItems.add(id);
        }
        setSelectedItems(newItems);
      } else if (shiftKey) {
        const [start, end] =
          index > lastSelectedIndex
            ? [lastSelectedIndex, index]
            : [index, lastSelectedIndex];
        const subList = items.slice(start, end + 1).map((item) => item.id);
        const a = new Set([...newItems, ...subList]);
        setSelectedItems(a);
      } else if (newItems.has(id) && newItems.size === 1) {
        setSelectedItems(new Set());
      } else {
        setSelectedItems(new Set([id]));
      }

      setLastSelectedIndex(index);
    },
    [lastSelectedIndex, items, selectedItems, setSelectedItems]
  );

  const handleItemOpenChange = React.useCallback(({ id, open }) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (open) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  const handleItemFocus = ({ index }) => {
    setCursor(index);
  };

  const setCursorClamped = useCallback(
    (delta) => {
      setCursor((prevState) => {
        const newIndex = clamp(prevState + delta, 0, items.length - 1);
        virtualizer.scrollToIndex(newIndex);
        return newIndex;
      });
    },
    [setCursor, items.length, virtualizer]
  );

  useHotkeys(["down", "j"], () => setCursorClamped(1), hotkeyOptions, [
    setCursorClamped,
  ]);
  useHotkeys(
    ["shift+down", "shift+j"],
    () => setCursorClamped(5),
    hotkeyOptions,
    [setCursorClamped]
  );
  useHotkeys(["up", "k"], () => setCursorClamped(-1), hotkeyOptions, [
    setCursorClamped,
  ]);
  useHotkeys(
    ["shift+up", "shift+k"],
    () => setCursorClamped(-5),
    hotkeyOptions,
    [setCursorClamped]
  );

  if (isLoading)
    return (
      <div className="c-following-lists-loading">
        <Spinner />
      </div>
    );

  if (rawItems.length === 0) {
    return (
      <Message>
        <p>
          You don&apos;t seem to <strong>follow</strong> anyone <i>yet</i>.
        </p>
      </Message>
    );
  }

  if (items.length === 0) {
    return (
      <>
        <FollowingLoadMoreButton accountId={accountId} />
        <Message>
          <p>
            There are no accounts witht he current <strong>filter</strong>
          </p>
        </Message>
      </>
    );
  }

  return (
    <div className="c-following-lists | stack">
      {!isDSC ? <FollowingLoadMoreButton accountId={accountId} /> : null}
      <div
        ref={rowsRef}
        style={{
          height: virtualizer.getTotalSize(),
          width: "100%",
          position: "relative",
        }}
      >
        {virtualizer.getVirtualItems().map((virtualRow) => {
          const { index } = virtualRow;
          const item = items[virtualRow.index];
          const isSelected = selectedItems.has(item.id);
          return (
            <div
              key={virtualRow.key}
              data-index={virtualRow.index}
              ref={virtualizer.measureElement}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                transform: `translateY(${virtualRow.start - scrollMargin}px)`,
              }}
            >
              <FollowingRow
                index={index}
                cursor={cursor}
                isSelected={isSelected}
                isOpen={openIds.has(item.id)}
                onItemOpenChange={handleItemOpenChange}
                onItemSelection={handleItemSelection}
                onItemFocus={handleItemFocus}
                onDragStart={handleDragStart}
                {...item}
              />
            </div>
          );
        })}
      </div>
      {isDSC ? <FollowingLoadMoreButton accountId={accountId} /> : null}
    </div>
  );
}

FollowingList.propTypes = {
  accountId: PropTypes.string,
};

FollowingList.defaultProps = {
  accountId: null,
};

export default FollowingList;
