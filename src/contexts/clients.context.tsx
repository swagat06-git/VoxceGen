"use client";

import { ClientService } from "@/services/clients.service";
import type { User } from "@/types/user";
import { useAuth, useClerk, useOrganization } from "@clerk/nextjs";
import React, { useContext, useState, type ReactNode, useEffect } from "react";

interface ClientContextProps {
  client?: User;
}

export const ClientContext = React.createContext<ClientContextProps>({
  client: undefined,
});

interface ClientProviderProps {
  children: ReactNode;
}

function SignedInClientSync({
  onClientLoaded,
}: {
  onClientLoaded: (user: User | undefined) => void;
}) {
  const { user } = useClerk();
  const { organization } = useOrganization();

  const fetchClient = async () => {
    try {
      const response = await ClientService.getClientById(
        user?.id as string,
        user?.emailAddresses[0]?.emailAddress as string,
        organization?.id as string,
      );
      onClientLoaded(response);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchOrganization = async () => {
    try {
      await ClientService.getOrganizationById(
        organization?.id as string,
        organization?.name as string,
      );
    } catch (error) {
      console.error(error);
    }
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    if (user?.id) {
      fetchClient();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: <explanation>
  useEffect(() => {
    if (organization?.id) {
      fetchOrganization();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [organization?.id]);

  return null;
}

export function ClientProvider({ children }: ClientProviderProps) {
  const [client, setClient] = useState<User>();
  const { isSignedIn } = useAuth();

  return (
    <ClientContext.Provider
      value={{
        client,
      }}
    >
      {isSignedIn ? <SignedInClientSync onClientLoaded={setClient} /> : null}
      {children}
    </ClientContext.Provider>
  );
}

export const useClient = () => {
  const value = useContext(ClientContext);

  return value;
};
