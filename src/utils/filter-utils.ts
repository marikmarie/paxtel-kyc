import { SalesAgentsData, SubscriberDataDto } from '@/hooks/types';
export const getUniqueAgentNames = ( allAgents: SalesAgentsData[] ) => {
    const seenAgentNames = new Set<string>();
    const agentMap: Array<{ value: string; label: string; id: string }> = [];

    allAgents?.forEach( ( agent: SalesAgentsData ) => {
        const name = agent?.firstName?.toUpperCase();
        if ( name && !seenAgentNames.has( name ) && agent.id ) {
            seenAgentNames.add( name );
            agentMap.push( {
                value: name,
                label: name,
                id: agent.id.toString()
            } );
        }
    } );

    return agentMap;
};

export const getUniqueNationalities = ( allSubscribers: SubscriberDataDto[] ) => {
    const seenNationalities = new Set<string>();

    return allSubscribers
        .map( ( subscriber: SubscriberDataDto ) => subscriber?.nationality?.toUpperCase() )
        .filter( ( nationality: string | undefined ) => {
            if ( !nationality || seenNationalities.has( nationality ) ) return false;
            seenNationalities.add( nationality );
            return true;
        } ) ?? [];
};

export const getUniqueDistributors = ( allDistributors: any[] ) => {
    const seenDistributorNames = new Set<string>();
    const distributorMap: Array<{ value: string; label: string; id: string }> = [];

    allDistributors?.forEach( ( distributor ) => {
        const name = distributor?.businessName?.toUpperCase();
        if ( name && !seenDistributorNames.has( name ) && distributor.id ) {
            seenDistributorNames.add( name );
            distributorMap.push( {
                value: name,
                label: name,
                id: distributor.id.toString(),
            } );
        }
    } );

    return distributorMap;
};

export const REGISTRATION_TYPES = ['SimSwap', 'NewRegistration', 'Deregistration'] as const;

export const ID_TYPE_OPTIONS = [
    { value: 'National Id', label: 'National ID' },
    { value: 'Refugee Id', label: 'Refugee ID' },
    { value: 'Passport', label: 'Passport' },
] as const;

export const SEX_OPTIONS = [
    { value: 'F', label: 'Female' },
    { value: 'M', label: 'Male' },
] as const;
