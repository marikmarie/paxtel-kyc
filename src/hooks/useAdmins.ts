import { useQueryClient, useQuery, useMutation } from '@tanstack/react-query';
import useRequest from '@/hooks/useRequest';
import { toast } from 'sonner';

const ADMINS_QUERY_KEY = ['allAdmins'] as const;
const ADMIN_QUERY_KEY = ['admin'] as const;

export interface Admin {
    createdAt: string | number | Date;
    id: number;
    firstName: string;
    lastName: string;
    emailAddress: string;
    msisdn: string;
    status: string;
}

export const useAdmins = ( id?: number ) => {
    const queryClient = useQueryClient();
    const request = useRequest();

    const { data: admins, isLoading: isLoadingAllAdmins, refetch: refetchAdmins } = useQuery<{
        data: Admin[]
    }>( {
        queryKey: ADMINS_QUERY_KEY,
        queryFn: async () => {
            const response = await request.get( '/users' );
            return response.data;
        },
    } );

    const { data: admin, isLoading: isLoadingAdmin } = useQuery<Admin>( {
        queryKey: [...ADMIN_QUERY_KEY, id],
        enabled: !!id,
        queryFn: async () => {
            const response = await request.get( `/users/${id}` );
            return response.data;
        },
    } );

    const createAdmin = useMutation( {
        mutationFn: async ( data: {
            firstName: string;
            lastName: string;
            emailAddress: string;
            msisdn: string;
        } ) => {
            return request.post( '/users/admins', data );
        },
        onSuccess: () => {
            queryClient.invalidateQueries( { queryKey: ADMINS_QUERY_KEY } );
            toast.success( 'Admin created successfully' );
        },
        onError: ( error: any ) => {
            toast.error( error?.response?.data?.message || 'Failed to create admin' );
        },
    } );

    const toggleAdminStatus = useMutation( {
        mutationFn: async ( { id, action }: { id: number; action: 'activate' | 'deactivate' } ) => {
            return request.post( `/users/admins/${id}/toggle-status?action=${action}` );
        },
        onSuccess: () => {
            queryClient.invalidateQueries( { queryKey: ADMINS_QUERY_KEY } );
            queryClient.invalidateQueries( { queryKey: [...ADMIN_QUERY_KEY, id] } );
        },
    } );

    return {
        admins,
        admin,
        isLoadingAllAdmins,
        isLoadingAdmin,
        refetchAdmins,
        createAdmin,
        activateAdmin: ( id: number ) => toggleAdminStatus.mutate( { id, action: 'activate' } ),
        deactivateAdmin: ( id: number ) => toggleAdminStatus.mutate( { id, action: 'deactivate' } ),
    };
};
