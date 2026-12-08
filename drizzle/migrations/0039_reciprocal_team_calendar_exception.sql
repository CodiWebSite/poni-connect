CREATE OR REPLACE FUNCTION public.get_delegated_leave_calendar(_month date)
RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
WITH active_delegations AS (
 SELECT d.delegator_user_id, d.department FROM public.leave_approval_delegates d
 WHERE d.delegate_user_id = auth.uid() AND d.is_active
 AND (now() AT TIME ZONE 'Europe/Bucharest')::date BETWEEN d.start_date AND d.end_date
), reciprocal_peer AS (
 SELECT CASE auth.uid()
 WHEN 'ebcea4c3-bed6-4960-bb27-4f43303094b3'::uuid THEN '50c33275-d49f-48a4-a9f9-ad6f36b70d4b'::uuid
 WHEN '50c33275-d49f-48a4-a9f9-ad6f36b70d4b'::uuid THEN 'ebcea4c3-bed6-4960-bb27-4f43303094b3'::uuid
 END AS user_id
), departments AS (
 SELECT department FROM active_delegations WHERE department IS NOT NULL
 UNION
 SELECT lda.department FROM public.leave_department_approvers lda JOIN active_delegations d ON d.delegator_user_id = lda.approver_user_id
 UNION
 SELECT p.department FROM public.profiles p JOIN reciprocal_peer peer ON peer.user_id = p.user_id WHERE p.department IS NOT NULL
 UNION
 SELECT lda.department FROM public.leave_department_approvers lda JOIN reciprocal_peer peer ON peer.user_id = lda.approver_user_id
), employees AS (
 SELECT epd.id, er.user_id, epd.last_name || ' ' || epd.first_name AS name, epd.department
 FROM public.employee_personal_data epd LEFT JOIN public.employee_records er ON er.id = epd.employee_record_id
 WHERE NOT epd.is_archived AND epd.department IN (SELECT department FROM departments)
), leaves AS (
 SELECT e.id AS employee_id, e.name AS employee_name, e.department, lr.start_date, lr.end_date, 'co'::text AS leave_type
 FROM employees e JOIN public.leave_requests lr ON lr.epd_id=e.id OR (lr.epd_id IS NULL AND lr.user_id=e.user_id)
 WHERE lr.status='approved' AND lr.start_date <= (date_trunc('month', _month) + interval '1 month - 1 day')::date AND lr.end_date >= date_trunc('month', _month)::date
 UNION
 SELECT e.id, e.name, e.department, (hr.details->>'startDate')::date, (hr.details->>'endDate')::date,
 coalesce(hr.details->>'leaveType',hr.details->>'leave_type','co')
 FROM employees e JOIN public.hr_requests hr ON hr.details->>'epd_id'=e.id::text OR (nullif(hr.details->>'epd_id','') IS NULL AND hr.user_id=e.user_id)
 WHERE hr.request_type='concediu' AND hr.status='approved'
 AND hr.details->>'startDate' ~ '^\d{4}-\d{2}-\d{2}$' AND hr.details->>'endDate' ~ '^\d{4}-\d{2}-\d{2}$'
 AND hr.details->>'startDate' <= to_char(date_trunc('month', _month) + interval '1 month - 1 day','YYYY-MM-DD')
 AND hr.details->>'endDate' >= to_char(date_trunc('month', _month),'YYYY-MM-DD')
)
SELECT jsonb_build_object('departments', coalesce((SELECT jsonb_agg(department ORDER BY department) FROM departments),'[]'::jsonb),
 'leaves',coalesce((SELECT jsonb_agg(to_jsonb(l)) FROM leaves l),'[]'::jsonb));
$function$;
REVOKE ALL ON FUNCTION public.get_delegated_leave_calendar(date) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_delegated_leave_calendar(date) TO authenticated, service_role;
COMMENT ON FUNCTION public.get_delegated_leave_calendar(date) IS 'Read-only approved absence calendar for active delegates, plus the permanent reciprocal Ciornei–Tabara team-calendar exception. No approval or personal-data grants.';