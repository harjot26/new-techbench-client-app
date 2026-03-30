const API_VERSION = "";

export const API_ROUTES = {
  auth: {
    login: `${API_VERSION}/apigateway/login/`,
    register: `${API_VERSION}/apigateway/register/`,
    resendOTP: `${API_VERSION}/apigateway/resend_otp/`,
    verify: `${API_VERSION}/apigateway/OtpHandler/`,
    forgotPassword: `${API_VERSION}/apigateway/forgetpassword/`,
    logout: `${API_VERSION}/apigateway/logout/`,
  },
  dashboard: {
    vendor: {
      invoice: `${API_VERSION}/api/getvendordashboarddetail/`,
      departmets: (date: string) =>
        `${API_VERSION}/apigateway/vendor_dashboard/?date=${date}`,
    },
    client: {
      getDashboardData: `${API_VERSION}/apigateway/client_dashboard/`,
      shortlist_count: `${API_VERSION}/api/shortlist/count/`,
      active_resource_count: (client_id: number) =>
        `${API_VERSION}/api/purchaseorder/?client_id=${client_id}&active_poc=True`,
    },
  },
  users: {
    get_me: `${API_VERSION}/apigateway/get_user/`,
    superadmin: {
      bulk_users: (ids: string) =>
        `${API_VERSION}/apigateway/users/bulk-retrieve/?ids=${ids}`,
      vendor_registration: `${API_VERSION}/apigateway/superadmin_client_and_vendor_approval/?role=vendor&is_approved=null`,
      client_registration: `${API_VERSION}/apigateway/superadmin_client_and_vendor_approval/?role=client&is_approved=null`,
      get_user_address: (id: number) =>
        `${API_VERSION}/apigateway/address/${id}/`,
      post_user_address: (id: number) =>
        `${API_VERSION}/apigateway/address/${id}/`,
      put_user_address: (id: number) =>
        `${API_VERSION}/apigateway/address/${id}/`,
      patch_extra_info: `${API_VERSION}/apigateway/extra-info/update/`,
      get_vendor_details: (id: number) =>
        `${API_VERSION}/apigateway/superadmin_client_and_vendor_approval/?role=vendor&is_approved=true&id=${id}`,
      get_client_details: (id: number) =>
        `${API_VERSION}/apigateway/superadmin_client_and_vendor_approval/?role=client&is_approved=true&id=${id}`,
    },
    resources: {
      // superadmin & vendor
      all: `${API_VERSION}/apigateway/resource/`,

      // vendor
      create: `${API_VERSION}/apigateway/resource/`,
      update: (id: number) => `${API_VERSION}/apigateway/resource/${id}/`,
      pause: (id: number) =>
        `${API_VERSION}/apigateway/resource/${id}/active-status/`,
      delete: (id: number) => `${API_VERSION}/apigateway/resource/${id}/`,
      byId: (id: number) =>
        `${API_VERSION}/apigateway/resource/?resource_id=${id}`,
      get_pov_Ids: (id: number[]) =>
        `${API_VERSION}/api/get_povs/?resource_ids=${id}`,
      active_or_inactive: (id: number) =>
        `${API_VERSION}/apigateway/resources/${id}/active-status/`,
      delete_res: (id: number) =>
        `${API_VERSION}/apigateway/resource/?id=${id}`,
      view_log_errors: `${API_VERSION}/apigateway/bulk_upload_logs/`,

      // client
      available: `${API_VERSION}/apigateway/resources/available/?available_in_days=30`,
      bulk_resources: (ids: string) =>
        `${API_VERSION}/apigateway/resources/bulk-retrieve/?ids=${ids}`,

      //superadmim
      get_vendor_resources: (vendor_id: number) =>
        `${API_VERSION}/apigateway/resource/?vendor_id=${vendor_id}`,
      get_client_resources: (client_id: number) =>
        `${API_VERSION}/apigateway/resource/?client_id=${client_id}`,
      add_client_rate: (resource_id: number) =>
        `${API_VERSION}/apigateway/resource/${resource_id}/rates/`,
    },
    subusers: {
      all: `${API_VERSION}/apigateway/sub_user/`,
      managers: `${API_VERSION}/apigateway/get_all_subusers/?role=hiring_manager/`,
      managerAndHrAndMe: `${API_VERSION}/apigateway/sub_user/?sub_role=hiring_manager,hr&include_self=true`,
      subUsersAndMe: `${API_VERSION}/apigateway/sub_user/?scope=descendants&include_self=true`,
      byId: (id: number) => `${API_VERSION}/users/managers/${id}/`,
      get_user_subuser: (user_id: number) =>
        `${API_VERSION}/apigateway/sub_user/?user_id=${user_id}`,

      // superadmin
      get_site_head: `${API_VERSION}/apigateway/sub_user/?sub_role=site_head/`,
    },
  },
  shortlist: {
    all: `${API_VERSION}/api/shortlist/`,
    byResourceId: (id: number) =>
      `${API_VERSION}/api/shortlist/?resource_id=${id}`,
    post: `${API_VERSION}/api/shortlist/`,
    delete: (ids: string) =>
      `${API_VERSION}/api/shortlist/?shortlist_ids=${ids}`,
  },
  interviews: {
    all: `${API_VERSION}/api/interviewschedule/`,
    create: `${API_VERSION}/api/interviewschedule/`,
    cancel: `${API_VERSION}/api/interviewschedule/`,
    reshecule: `${API_VERSION}/api/reschedule_interview/`,
    byResourceIds: (ids: string) =>
      `${API_VERSION}/api/interviewschedule/?resource_id=${ids}`,
    addRating: (id: number) => `${API_VERSION}/api/interviews_feedback/${id}/`,
    feedBakcByResourceId: (id: number) =>
      `${API_VERSION}/api/interviews_feedback/?resource_id=${id}`,
  },
  procuremnet: {
    create: `${API_VERSION}/api/purchaseorder/`,
    all: `${API_VERSION}/api/purchaseorder/`,
    byId: (id: number) => `${API_VERSION}/api/purchaseorder/?id=${id}`,
    patch: `${API_VERSION}/api/purchaseorder/`,
    put: `${API_VERSION}/api/purchaseorder/`,
    generate_sow: `${API_VERSION}/api/generate_pdf/`,
    upload_sow: `${API_VERSION}/api/sow/`,
    upload_po: `${API_VERSION}/api/po_doc/`,
  },
  purchaseOrders: {
    all: `${API_VERSION}/api/purchaseorder/`,
    byId: (id: number | string) => `${API_VERSION}/api/purchaseorder/?id=${id}`,
    byIds: (ids: number[]) =>
      `${API_VERSION}/api/purchaseorder/?list_of_ids=[${ids.join(",")}]`,
    create: `${API_VERSION}/api/purchaseorder/`,
    vendor: {
      all: `${API_VERSION}/api/purchaseordervendor/`,
      byId: (id: number) => `${API_VERSION}/api/purchaseordervendor/?id=${id}`,
    },
    byResourceId: (id: number) =>
      `${API_VERSION}/api/purchaseorder/?resource_id=${id}`,
    superadmin: {
      get_client_po: `${API_VERSION}/api/purchaseorder/?get_all=true`,
      get_client_po_by_id: (id: number) =>
        `${API_VERSION}/api/purchaseorder/?id=${id}`,
      patch: `${API_VERSION}/api/purchaseorder/`,
      get_vendor_po: `${API_VERSION}/api/purchaseordervendor/?get_all=true`,
      get_vendor_po_by_id: (id: number) =>
        `${API_VERSION}/api/purchaseordervendor/?id=${id}`,
    },
    revision: {
      client: {
        update_end_date: `${API_VERSION}/api/temporary_revision_data/`,
        raise_revision: `${API_VERSION}/api/raise-revision/`,
      },
    },
  },
  timesheets: {
    all: `${API_VERSION}/api/timesheets/`,
    getWeekTimesheet: (
      pov_id: string | null,
      week: string | null,
      year: string | null
    ) =>
      `${API_VERSION}/api/timesheets/?pov_id=${pov_id}&&week=${week}&&year=${year}`,
    put: `${API_VERSION}/api/timesheets/`,
    create: `${API_VERSION}/api/timesheets/`,
    byResourceId: (id: number) =>
      `${API_VERSION}/api/timesheets/?resource_id=${id}`,
  },
  invoices: {
    vendor: {
      all: `${API_VERSION}/api/vendorinvoice/`,
      byId: (id: number) => `${API_VERSION}/api/vendorinvoice/?id=${id}`,
      approve_or_reject: `${API_VERSION}/api/vendorinvoice/`,
    },
    client: {
      all: `${API_VERSION}/api/clientinvoice/`,
      byId: (invoice_id: string) =>
        `${API_VERSION}/api/clientinvoice/?id=${invoice_id}`,
      make_payment: `${API_VERSION}/api/clientinvoice/`,
    },
  },
  projects: {
    byId: (id: number) => `${API_VERSION}/apigateway/projects/?id=${id}`,
    create: (id: number) =>
      `${API_VERSION}/apigateway/projects/?resource_id=${id}`,
    update: (id: number) => `${API_VERSION}/apigateway/projects/?id=${id}`,
    delete: (id: number) => `${API_VERSION}/apigateway/projects/?id=${id}`,
  },
  searchKeys: {
    all: `${API_VERSION}/apigateway/search_key/`,
    skills: `${API_VERSION}/apigateway/skills/`,
    primary_skill: `${API_VERSION}/apigateway/primary_skills/`,
    create: `${API_VERSION}/apigateway/search_key/`,
    delete: (id: number) => `${API_VERSION}/apigateway/search_key/?id=${id}`,
  },
  supportcenter: {
    escalation: {
      all: `${API_VERSION}/api/escalation-list/`,
      byId: (id: number) => `${API_VERSION}/api/conflict-detail/${id}/`,
      raise: `${API_VERSION}/api/raise-conflict/`,
      close: (id: number) => `${API_VERSION}/api/conflict-close/${id}/`,
      update_conflict: (id: number) =>
        `${API_VERSION}/api/update-conflict/${id}/`,
    },
    query: {
      all: `${API_VERSION}/api/query-list/`,
      byId: (id: number) => `${API_VERSION}/api/conflict-detail/${id}/`,
      raise: `${API_VERSION}/api/raise-conflict/`,
      close: (id: number) => `${API_VERSION}/api/conflict-close/${id}/`,
      reopen: (id: number) => `${API_VERSION}/api/conflict-reopen/${id}/`,
    },
    update_temp_timesheet: (id: number) =>
      `${API_VERSION}/api/temp-timesheet-update/${id}/`,
    get_admin_conflict: (conflict_id: number) =>
      `${API_VERSION}/api/conflict-detail-admin/${conflict_id}/`,
  },
  revisions: {
    all: `${API_VERSION}/api/revision-list/`,
    primary: `${API_VERSION}/api/primary-revisions/`,
    byId: (id: number) => `${API_VERSION}/api/revision-detail/${id}/`,
    admin_byId: (id: number) =>
      `${API_VERSION}/api/revision-detail-admin/${id}/`,
    raise: `${API_VERSION}/api/raise-revision/`,

    accept: (id: number) => `${API_VERSION}/api/revision-accept/${id}/`,
    decline: (id: number) => `${API_VERSION}/api/revision-decline/${id}/`,

    close: (id: number) => `${API_VERSION}/api/revision-close/${id}/`,
    reopen: (id: number) => `${API_VERSION}/api/revision-reopen/${id}/`,

    update_revision: (id: number) =>
      `${API_VERSION}/api/update_revision/${id}/`,
    update_end_date: (id: number) =>
      `${API_VERSION}/api/update_resource_dates/${id}/`,
  },
  chat: {
    get_revision_message_list: `${API_VERSION}/api/revision-message-list/`,
    get_conflict_message_list: `${API_VERSION}/api/conflict-message-list/`,
    revision_send_message: `${API_VERSION}/api/revision-message/`,
    conflict_send_message: `${API_VERSION}/api/conflict-message/`,
  },
  notification: {
    get_all_notifications: `${API_VERSION}/notification/target-notifications/`,
    mark_as_read: `${API_VERSION}/notification/mark-target-notifications-as-read/`,
  },
  manage_profile: {
    get: `${API_VERSION}/apigateway/extra-info/update/`,
    update: `${API_VERSION}/apigateway/extra-info/update/`,
    profile_picture_upload: `${API_VERSION}/apigateway/profile_upload/`,
    address: `${API_VERSION}/apigateway/address/`,
    req_docs: `${API_VERSION}/apigateway/requested_documents/`,
    update_docs: `${API_VERSION}/apigateway/requested_documents/`,
    change_request: (type: "sez" | "address") =>
      `${API_VERSION}/apigateway/change_request/${type}/`,
    // vendor
    create_sez_req: `${API_VERSION}/apigateway/change_request/SEZ/`,
    create_msme_req: `${API_VERSION}"/apigateway/change_request/MSME/`,
    create_bank_req: `${API_VERSION}/apigateway/change_request/Bank/`,
  },
  cost_centers: {
    all: `${API_VERSION}/apigateway/cost_center/`,
    create: `${API_VERSION}/apigateway/cost_center/`,
    post: `${API_VERSION}/apigateway/cost_center/`,
    patch: (id: number) => `${API_VERSION}/apigateway/cost_center/?id=${id}`,
    assign: `${API_VERSION}/apigateway/superadmin_client_and_vendor_approval/`,
  },

  company_address: `${API_VERSION}/apigateway/address/`,
  company_departments: {
    all: `${API_VERSION}/apigateway/department_name/`,
    create: `${API_VERSION}/apigateway/department_name/`,
    edit: (id: number) => `${API_VERSION}/apigateway/department_name/?id=${id}`,
    delete: (id: number) =>
      `${API_VERSION}/apigateway/department_name/?id=${id}`,
  },
  company_projects: {
    all: `${API_VERSION}/apigateway/project_name/`,
    create: `${API_VERSION}/apigateway/project_name/`,
    edit: (id: number) => `${API_VERSION}/apigateway/project_name/?id=${id}`,
    delete: (id: number) => `${API_VERSION}/apigateway/project_name/?id=${id}`,
  },
  company_tax_details: `${API_VERSION}/api/vendorinvoice/?get_tax_details=true`,
  company_req_docs: {
    get: `${API_VERSION}/apigateway/requested_documents/`,
    upload: `${API_VERSION}/apigateway/requested_documents/`,
  },
  superadmin_req_docs: {
    get: (user_id: number) =>
      `${API_VERSION}/apigateway/requested_documents/superadmin/?id=${user_id}`,
    patch: (user_id: number) =>
      `${API_VERSION}/apigateway/requested_documents/superadmin/?id=${user_id}`,
    put: (user_id: number) =>
      `${API_VERSION}/apigateway/requested_documents/superadmin/?id=${user_id}`,
    post: (user_id: number, required: boolean) =>
      `${API_VERSION}/apigateway/requested_documents/superadmin/?id=${user_id}&required=${required}`,
  },
  work_calendar: {
    //vendor
    mark_unavailability: `${API_VERSION}/api/unavailability/`,
    interview_schedule: `${API_VERSION}/api/interviewschedule/`,
  },
  currency: {
    local_currency: (country_code: string) => {
      const url =
        process.env.NODE_ENV === "development"
          ? `http://192.168.100.216:8000/utils/currency_convert/?country_code=${country_code ?? ""}`
          : `${process.env.NEXT_PUBLIC_API_URL}/utils/currency_convert/?country_code=${country_code ?? ""}`;
      return url;
    },
  },
} as const;
