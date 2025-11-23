import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import type { Client } from "@shared/schema";

export default function ClientProfile() {
  const { data: profile, isLoading } = useQuery<Client>({
    queryKey: ["/api/client/profile"],
  });

  if (isLoading) {
    return (
      <div className="p-6">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <Card>
          <CardContent className="py-12 text-center">
            <span className="material-icons text-6xl text-muted-foreground mb-4 block">
              person_off
            </span>
            <p className="text-muted-foreground">Profile not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-medium text-foreground">My Profile</h1>
        <p className="text-muted-foreground mt-1">
          View your personal information and settings
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-muted-foreground">Full Name</label>
              <p className="text-foreground font-medium">{profile.fullName}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Email</label>
              <p className="text-foreground font-medium">{profile.email}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Phone</label>
              <p className="text-foreground font-medium">{profile.phoneNumber}</p>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Date of Birth</label>
              <p className="text-foreground font-medium">{profile.dateOfBirth}</p>
            </div>
          </div>
          <div>
            <label className="text-sm text-muted-foreground">Address</label>
            <p className="text-foreground font-medium">{profile.address}</p>
          </div>
          {profile.ndisNumber && (
            <div>
              <label className="text-sm text-muted-foreground">NDIS Number</label>
              <p className="text-foreground font-medium">{profile.ndisNumber}</p>
            </div>
          )}
          {profile.emergencyContactName && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground">Emergency Contact</label>
                <p className="text-foreground font-medium">{profile.emergencyContactName}</p>
              </div>
              <div>
                <label className="text-sm text-muted-foreground">Emergency Phone</label>
                <p className="text-foreground font-medium">{profile.emergencyContactPhone}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {profile.supportNeeds && (
        <Card>
          <CardHeader>
            <CardTitle>Support Needs</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground whitespace-pre-wrap">{profile.supportNeeds}</p>
          </CardContent>
        </Card>
      )}

      {profile.medicalInfo && (
        <Card>
          <CardHeader>
            <CardTitle>Medical Information</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-foreground whitespace-pre-wrap">{profile.medicalInfo}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
