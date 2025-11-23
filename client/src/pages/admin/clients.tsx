import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { useState } from "react";
import type { Client } from "@shared/schema";

export default function Clients() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data: clients, isLoading } = useQuery<Client[]>({
    queryKey: ["/api/clients"],
  });

  const filteredClients = clients?.filter(client =>
    client.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    client.ndisNumber?.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium text-foreground">Clients</h1>
          <p className="text-muted-foreground mt-1">Manage your support clients</p>
        </div>
        <Link href="/clients/new">
          <Button data-testid="button-add-new-client">
            <span className="material-icons text-lg mr-2">person_add</span>
            Add Client
          </Button>
        </Link>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <span className="material-icons absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              search
            </span>
            <Input
              type="search"
              placeholder="Search clients by name, email, or NDIS number..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-testid="input-search-clients"
            />
          </div>
        </CardContent>
      </Card>

      {/* Clients List */}
      <Card>
        <CardHeader>
          <CardTitle>
            All Clients ({filteredClients.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-4 p-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-48" />
                    <Skeleton className="h-3 w-32" />
                  </div>
                  <Skeleton className="h-8 w-24" />
                </div>
              ))}
            </div>
          ) : filteredClients.length > 0 ? (
            <div className="space-y-2">
              {filteredClients.map((client) => (
                <Link key={client.id} href={`/clients/${client.id}`}>
                  <div 
                    className="flex items-center gap-4 p-4 rounded-lg border border-border hover-elevate active-elevate-2 cursor-pointer"
                    data-testid={`client-card-${client.id}`}
                  >
                    <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-medium text-lg">
                      {client.fullName[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-medium text-lg">{client.fullName}</p>
                        <div className={`px-2 py-0.5 rounded text-xs font-medium ${
                          client.status === 'active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {client.status}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        {client.email && (
                          <div className="flex items-center gap-1">
                            <span className="material-icons text-base">email</span>
                            {client.email}
                          </div>
                        )}
                        {client.ndisNumber && (
                          <div className="flex items-center gap-1">
                            <span className="material-icons text-base">badge</span>
                            {client.ndisNumber}
                          </div>
                        )}
                        {client.ndisManagementType && (
                          <div className="flex items-center gap-1">
                            <span className="material-icons text-base">folder_special</span>
                            {client.ndisManagementType}
                          </div>
                        )}
                      </div>
                    </div>
                    <span className="material-icons text-muted-foreground">chevron_right</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <span className="material-icons text-6xl text-muted-foreground/30 mb-4 block">
                people_outline
              </span>
              <h3 className="text-lg font-medium mb-2">
                {searchQuery ? "No clients found" : "No clients yet"}
              </h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery 
                  ? "Try adjusting your search terms" 
                  : "Add your first client to get started"}
              </p>
              {!searchQuery && (
                <Link href="/clients/new">
                  <Button>
                    <span className="material-icons text-lg mr-2">person_add</span>
                    Add Client
                  </Button>
                </Link>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
