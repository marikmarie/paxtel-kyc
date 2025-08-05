import ReactDataGrid from "@inovua/reactdatagrid-community";
import "@inovua/reactdatagrid-community/index.css";
import { useMemo } from "react";

export function useDataGridTable<T>(props: {
	columns: {
		name: string;
		header: string;
		defaultFlex?: number;
		width?: number;
		render?: (row: { data: T }) => React.ReactNode;
		sortable?: boolean;
		filterable?: boolean;
		hidden?: boolean;
	}[];
	data: T[];
	loading: boolean;
	mih?: string;
	enableSelection?: boolean;
	onRowClick?: (row: { data: T }) => void;
	onSelectionChange?: (selectedRows: T[]) => void;
}) {
	const {
		columns,
		data,
		loading,
		mih = "60vh",
		enableSelection = false,
		onRowClick,
		onSelectionChange,
	} = props;

	// Transform columns for React Data Grid
	const transformedColumns = useMemo(() => {
		return columns.map((col) => ({
			name: col.name,
			header: col.header,
			width: col.width || 150,
			flex: col.defaultFlex || 1,
			defaultWidth: col.width || 150,
			minWidth: 100,
			sortable: col.sortable !== false,
			filterable: col.filterable !== false,
			hidden: col.hidden || false,
			render: col.render,
		}));
	}, [columns]);

	// Handle row selection
	const handleSelectionChange = (selected: any) => {
		const selectedData = data.filter((_, index) => selected.includes(index));
		onSelectionChange?.(selectedData);
	};

	// Handle row click
	const handleRowClick = (row: { data: T }) => {
		onRowClick?.(row);
	};

	const dataGridTable = useMemo(
		() => (
			<ReactDataGrid
				idProperty="id"
				columns={transformedColumns}
				dataSource={data}
				showCellBorders
				showHeader
				enableColumnAutosize={true}
				loading={loading}
				style={{
					minHeight: mih,
					height: "100%",
					width: "100%",
				}}
				filterable
				allowUnsort
				theme="default-light"
				activateRowOnFocus
				allowGroupSplitOnReorder
				autoCheckboxColumn={enableSelection}
				autoFocusOnEditComplete
				cellSelectionByIndex
				checkResizeDelay={0}
				checkboxOnlyRowSelect={enableSelection}
				checkboxSelectEnableShiftKey={enableSelection}
				clearDataSourceCacheOnChange
				clearNodeCacheOnDataSourceChange
				collapseChildrenOnAsyncNodeCollapse
				collapseChildrenRecursive
				columnFilterContextMenuConstrainTo={""}
				rowDetailsWidth={"max-viewport-width"}
				columnResizeProxyWidth={5}
				nativeScroll
				detailsGridCacheKey=""
				keyPageStep={5}
				preventRowSelectionOnClickWithMouseMove
				sortFunctions={{}}
				generateIdFromPath={false}
				columnResizeHandleWidth={5}
				showWarnings
				isExpandKeyPressed={() => false}
				shareSpaceOnResize
				columnReorderScrollByAmount={10}
				rowHeight={50}
				selectNodesRecursive
				groupNestingSize={20}
				showColumnMenuFilterOptions
				columnFilterContextMenuPosition=""
				nodesProperty=""
				livePaginationLoadMaskHideDelay={0}
				showColumnMenuLockOptions
				expandGroupTitle={false}
				nodePathSeparator="/"
				reorderProxySize={5}
				toggleRowSelectOnClick={enableSelection}
				hideGroupByColumns
				rowReorderScrollByAmount={10}
				idPropertySeparator="-"
				isStartEditKeyPressed={() => false}
				livePaginationLoadNextDelay={0}
				toggleCellSelectOnClick
				editStartEvent="dblclick"
				enableKeyboardNavigation
				isBinaryOperator={() => false}
				growExpandHeightWithDetails
				groupPathSeparator="/"
				showColumnMenuGroupOptions
				rowExpandHeight={200}
				preventDefaultTextSelectionOnShiftMouseDown
				isCollapseKeyPressed={() => false}
				rtl={false}
				showColumnMenuSortOptions
				treeNestingSize={20}
				virtualized
				virtualizeColumnsThreshold={10}
				multiRowExpand
				columnHeaderUserSelect
				columnUserSelect
				onRowClick={handleRowClick}
				onSelectionChange={handleSelectionChange}
			/>
		),
		[transformedColumns, data, loading, mih, enableSelection, onRowClick, onSelectionChange]
	);

	return dataGridTable;
}
