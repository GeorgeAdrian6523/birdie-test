import {
  DataGroupResponse,
  DataGroupsArrayResponse,
  FactSheetResponse,
  // DataGroupFieldResponse, 
  // FactSheetValueResponse, 
} from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE as string;


// // Mock data for technical interview
// const mockDataGroups: DataGroupResponse[] = [
//   {
//     id: 1,
//     name: "Customer Research",
//     description: "Customer insights and behavior analysis",
//     image_path: "/placeholder.png",
//     creation_date: "2024-01-15T10:00:00Z",
//     creator_id: 1,
//     data_files: [
//       {
//         id: 1,
//         name: "customer_survey_2024.pdf",
//         type: "pdf",
//         version: {
//           id: 1,
//           version_number: 1,
//           creation_date: "2024-01-15T10:00:00Z",
//           file_path: "/files/customer_survey_2024.pdf",
//           file_size: 2048576,
//           status: "processed"
//         }
//       }
//     ]
//   },
//   {
//     id: 2,
//     name: "Market Analysis",
//     description: "Market trends and competitive analysis",
//     image_path: "/placeholder.png",
//     creation_date: "2024-01-20T14:30:00Z",
//     creator_id: 1,
//     data_files: [
//       {
//         id: 2,
//         name: "market_report_q1.xlsx",
//         type: "xlsx",
//         version: {
//           id: 2,
//           version_number: 1,
//           creation_date: "2024-01-20T14:30:00Z",
//           file_path: "/files/market_report_q1.xlsx",
//           file_size: 1024768,
//           status: "processed"
//         }
//       }
//     ]
//   },
//   {
//     id: 3,
//     name: "User Personas",
//     description: "Detailed user persona profiles and characteristics",
//     image_path: "/placeholder.png",
//     creation_date: "2024-02-01T09:15:00Z",
//     creator_id: 1,
//     data_files: []
//   }
// ];

// const mockFactSheets: FactSheetResponse[] = [
//   {
//     id: 1,
//     name: "Primary Customer Persona",
//     description: "Main target customer profile",
//     image_path: "/placeholder.png",
//     creation_date: "2024-01-16T11:00:00Z",
//     data_group_id: 1,
//     creator_id: 1,
//     values: [
//       {
//         id: 1,
//         name: "Age Range",
//         value: "25-40 years old",
//         ai_generated: false,
//         validation_date: "2024-01-16T11:00:00Z",
//         creation_date: "2024-01-16T11:00:00Z",
//         fact_sheet_id: 1,
//         data_group_field_id: 1,
//         sources: [],
//         data_group_field: {
//           id: 1,
//           name: "Demographics",
//           description: "Age and demographic information",
//           prompt: "Extract demographic information",
//           field_type: "text",
//           creation_date: "2024-01-16T11:00:00Z",
//           data_group_id: 1
//         }
//       },
//       {
//         id: 2,
//         name: "Income Level",
//         value: "$50,000 - $80,000 annually",
//         ai_generated: true,
//         validation_date: "2024-01-16T11:00:00Z",
//         creation_date: "2024-01-16T11:00:00Z",
//         fact_sheet_id: 1,
//         data_group_field_id: 2,
//         sources: [],
//         data_group_field: {
//           id: 2,
//           name: "Income",
//           description: "Annual income range",
//           prompt: "Extract income information",
//           field_type: "text",
//           creation_date: "2024-01-16T11:00:00Z",
//           data_group_id: 1
//         }
//       }
//     ]
//   },
//   {
//     id: 2,
//     name: "Secondary Customer Persona",
//     description: "Secondary target customer profile",
//     image_path: "/placeholder.png",
//     creation_date: "2024-01-18T15:30:00Z",
//     data_group_id: 1,
//     creator_id: 1,
//     values: []
//   },
//   {
//     id: 3,
//     name: "Market Competitor Analysis",
//     description: "Analysis of main competitors",
//     image_path: "/placeholder.png",
//     creation_date: "2024-01-21T10:00:00Z",
//     data_group_id: 2,
//     creator_id: 1,
//     values: []
//   }
// ];


function handleError(error: unknown, context: string): never {
  let message = "An unexpected error occurred.";
  
  if (error instanceof Error) {
    message = error.message;
  }

  throw new Error(`${context}: ${message}`);
}


export const listDataGroups = async (
  offset: number = 0, 
  limit: number = 10, 
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _data_group_id?: number // Prefixed with underscore to indicate unused parameter
): Promise<DataGroupsArrayResponse> => {
  try {
    const res = await fetch(
      `${API_BASE}/data_group/?offset=${offset}&limit=${limit}`,
      {cache: "no-store"}
    );

    if (!res.ok) {
      throw new Error(`Failed to retrieve the data groups: ${res.status} ${res.statusText}`);
    }

    return res.json();
  } catch (error) {
    handleError(error, "listDataGroups");
  }
};

export const getDataGroup = async (id: number): Promise<DataGroupResponse> => {
  try {
    const res = await fetch(`${API_BASE}/data_group/${id}`, { cache: "no-store" });

    if (!res.ok) {
      throw new Error(`Failed to retrieve the data group with id ${id}: ${res.status} ${res.statusText}`);
    }

    return res.json();
  } catch (error) {
    handleError(error, "getDataGroups");
  }
};

export const getFactSheet = async (id: number): Promise<FactSheetResponse> => {
  try {
    const res = await fetch(`${API_BASE}/fact_sheet/${id}`, { cache: "no-store" });

    if (!res.ok) {
      throw new Error(`Failed to retrieve fact sheet with id ${id}: ${res.status} ${res.statusText}`);
    }

    return res.json();
  } catch (error) {
    handleError(error, `getFactSheet(${id})`);
  }
};

export const listFactSheets = async (
  offset: number = 0,
  limit: number = 10,
  data_group_id?: number
): Promise<FactSheetResponse[]> => {
  try {
    const queryParams = new URLSearchParams({
      offset: String(offset),
      limit: String(limit),
    });

    if (data_group_id !== undefined) {
      queryParams.append("data_group_id", String(data_group_id));
    }

    const res = await fetch(`${API_BASE}/fact_sheet/?${queryParams.toString()}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch fact sheets: ${res.status} ${res.statusText}`);
    }

    return res.json();
  } catch (error) {
    handleError(error, "listFactSheets");
  }
};