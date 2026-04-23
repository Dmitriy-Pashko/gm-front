import { useReducer, useState, useMemo } from "react";

import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import type { ColumnDef, SortingState } from "@tanstack/react-table";

import { mockedMembers } from "./MockedData";
import type { Member } from "./MockedData";

function MainTable() {
  const rerender = useReducer(() => ({}), {})[1];

  const [sorting, setSorting] = useState<SortingState>([]);
  const [members] = useState<Member[]>(mockedMembers);

  const columns = useMemo<ColumnDef<Member>[]>(
    () => [
      {
        accessorKey: "nickname",
        cell: (info) => info.getValue(),
        header: () => <span>Member</span>,
        //this column will sort in ascending order by default since it is a string column
      },
      {
        accessorKey: "best_gvg",
        cell: (info) => info.getValue(),
        header: () => <span>Gvg best (M)</span>,
        // sortUndefined: "last", force undefined values to the end
        // sortDescFirst: false, first sort order will be ascending (nullable values can mess up auto detection of sort order)
      },
      {
        accessorKey: "last_gvg",
        cell: (info) => info.getValue(),
        header: () => <span>Gvg last (M)</span>,
        //this column will sort in descending order by default since it is a number column
      },
      {
        accessorKey: "best_gr",
        cell: (info) => info.getValue(),
        header: () => <span>GR best (K)</span>,
      },
      {
        accessorKey: "last_gr",
        cell: (info) => info.getValue(),
        header: () => <span>GR last (K)</span>,
      },
      {
        accessorKey: "tech_contribution",
        cell: (info) => info.getValue(),
        header: () => <span>Tech Contribution</span>,
      },
      {
        accessorKey: "first_team",
        cell: (info) => info.getValue(),
        header: () => <span>First Team</span>,
      },
      {
        accessorKey: "second_team",
        cell: (info) => info.getValue(),
        header: () => <span>Second Team</span>,
      },
      {
        accessorKey: "third_team",
        cell: (info) => info.getValue(),
        header: () => <span>Third Team</span>,
      },
      {
        accessorKey: "status",
        cell: (info) => info.getValue(),
        header: () => <span>Status</span>,
      },
    ],
    [],
  );

  const table = useReactTable({
    columns,
    data: members,
    debugTable: true,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(), //client-side sorting
    onSortingChange: setSorting, //optionally control sorting state in your own scope for easy access
    state: {
      sorting,
    },
    // autoResetPageIndex: false, // turn off page index reset when sorting or filtering - default on/true
    // enableMultiSort: false, //Don't allow shift key to sort multiple columns - default on/true
    // enableSorting: false, // - default on/true
    // enableSortingRemoval: false, //Don't allow - default on/true
    // isMultiSortEvent: (e) => true, //Make all clicks multi-sort - default requires `shift` key
    // maxMultiSortColCount: 3, // only allow 3 columns to be sorted at once - default is Infinity
  });

  console.log(table.getState().sorting);

  return (
    <div className="p-2">
      <h1>Main table will be here</h1>
      <div className="h-2"></div>
      <table>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <th key={header.id} colSpan={header.colSpan}>
                    {header.isPlaceholder ? null : (
                      <div
                        className="cursor-pointer select-none"
                        onClick={header.column.getToggleSortingHandler()}
                        title={
                          header.column.getCanSort()
                            ? header.column.getNextSortingOrder() === "asc"
                              ? "Sort ascending"
                              : header.column.getNextSortingOrder() === "desc"
                                ? "Sort descending"
                                : "Clear sort"
                            : undefined
                        }
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                        {{
                          asc: " 🔼",
                          desc: " 🔽",
                        }[header.column.getIsSorted() as string] ?? null}
                      </div>
                    )}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>
        <tbody>
          {table
            .getRowModel()
            .rows.slice(0, 10)
            .map((row) => {
              return (
                <tr key={row.id}>
                  {row.getVisibleCells().map((cell) => {
                    return (
                      <td key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
        </tbody>
      </table>
      <div>{table.getRowModel().rows.length.toLocaleString()} Rows</div>
      <div>
        <button
          className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-medium py-2 px-4 rounded-md cursor-pointer"
          onClick={() => rerender()}
        >
          Force Rerender
        </button>
      </div>
      <pre>{JSON.stringify(sorting, null, 2)}</pre>
    </div>
  );
}

export default MainTable;
