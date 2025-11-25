import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { useInitials } from '@/hooks/use-initials';
import { ArrowLeft, Edit, Mail, Phone, Calendar, User, GraduationCap, Shield, FileText, Clock, Hash, MapPin, Briefcase, Award, Activity, CheckCircle2, XCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import type { BreadcrumbItem } from '@/types';

interface UserIndonesia {
    id: number;
    nama: string;
    nama_lengkap?: string;
    email: string;
    role: string;
    telepon?: string;
    alamat?: string;
    tanggal_lahir?: string;
    tempat_lahir?: string;
    foto_profil?: string;
    aktif: boolean;
    gender?: string;
    created_at: string;
    updated_at: string;
    email_verified_at?: string;
    // Relationships
    aktivitas?: UserActivity[];
    pendaftaran_pkl?: any[];
    pendaftaran_sertifikasi?: any[];
}

interface UserActivity {
    id: number;
    jenis_aktivitas: string;
    deskripsi: string;
    created_at: string;
}



interface PKLData {
    transportasi: string;
    bidang_minat: string;
    tipe_bidang: string;
    motivasi: number;
    self_rating: string;
    laptop: string;
    dslr: string;
    video_review: string;
    content_creation: string;
    institusi: string;
    jurusan: string;
    semester: string;
}

interface UserStats {
    sertifikasi_count: number;
    pkl_count: number;
    documents_count: number;
    activities_count: number;
    profile_completion: number;
}

interface PageProps {
    pengguna?: UserIndonesia;
    userStats?: UserStats;
    pklData?: PKLData;
}

export default function UserDetail({ pengguna, userStats, pklData }: Readonly<PageProps>) {
    const getInitials = useInitials();

    // Handle case where pengguna is undefined
    if (!pengguna) {
        return (
            <AppLayout breadcrumbs={[
                { title: 'Dashboard', href: '/admin/dashboard' },
                { title: 'Manajemen Pengguna', href: '/admin/pengguna' },
                { title: 'Detail Pengguna', href: '/admin/pengguna' }
            ]}>
                <Head title="Detail Pengguna" />
                <div className="flex items-center justify-center min-h-[400px]">
                    <div className="text-center">
                        <h2 className="text-2xl font-bold text-gray-900">
                            Pengguna Tidak Ditemukan
                        </h2>
                        <p className="mt-2 text-gray-600">
                            Data pengguna yang Anda cari tidak dapat ditemukan.
                        </p>
                        <Button asChild className="mt-4">
                            <Link href="/admin/pengguna">
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Kembali ke Daftar Pengguna
                            </Link>
                        </Button>
                    </div>
                </div>
            </AppLayout>
        );
    }

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Manajemen Pengguna', href: '/admin/pengguna' },
        { title: 'Detail Pengguna', href: `/admin/pengguna/${pengguna.id}` }
    ];

    const getRoleBadgeColor = (role: string) => {
        switch (role) {
            case 'admin': return 'bg-red-100 text-red-800';
            case 'instructor': return 'bg-blue-100 text-blue-800';
            case 'instruktur': return 'bg-blue-100 text-blue-800';
            case 'assessor': return 'bg-green-100 text-green-800';
            case 'asesor': return 'bg-green-100 text-green-800';
            case 'student': return 'bg-gray-100 text-gray-800';
            case 'mahasiswa': return 'bg-gray-100 text-gray-800';
            case 'user': return 'bg-purple-100 text-purple-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const formatDate = (dateString: string) => {
        if (!dateString) return '-';
        try {
            return new Date(dateString).toLocaleDateString('id-ID', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        } catch {
            return '-';
        }
    };

    const getGenderDisplayName = (gender: string) => {
        switch (gender?.toLowerCase()) {
            case 'male': return 'Laki-laki';
            case 'female': return 'Perempuan';
            case 'laki-laki': return 'Laki-laki';
            case 'perempuan': return 'Perempuan';
            case 'l': return 'Laki-laki';
            case 'p': return 'Perempuan';
            default: return gender ? gender.charAt(0).toUpperCase() + gender.slice(1) : 'Tidak Diketahui';
        }
    };

    const getRoleDisplayName = (role: string) => {
        switch (role) {
            case 'admin': return 'Administrator';
            case 'instructor': return 'Instruktur';
            case 'instruktur': return 'Instruktur';
            case 'assessor': return 'Asesor';
            case 'asesor': return 'Asesor';
            case 'student': return 'Mahasiswa';
            case 'mahasiswa': return 'Mahasiswa';
            case 'user': return 'Pengguna';
            default: return role ? role.charAt(0).toUpperCase() + role.slice(1) : 'Tidak Diketahui';
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`Detail Pengguna - ${pengguna.nama_lengkap || pengguna.nama}`} />
            
            <div className="flex h-full flex-1 flex-col gap-6 rounded-xl p-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" asChild>
                            <Link href="/admin/pengguna" className="flex items-center gap-2">
                                <ArrowLeft className="h-4 w-4" />
                                Kembali
                            </Link>
                        </Button>
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">Detail Pengguna</h1>
                            <p className="text-muted-foreground">Informasi lengkap pengguna</p>
                        </div>
                    </div>
                    <Button asChild>
                        <Link href={`/admin/pengguna/${pengguna.id}/edit`} className="flex items-center gap-2">
                            <Edit className="h-4 w-4" />
                            Edit Pengguna
                        </Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Profile Card */}
                    <Card className="lg:col-span-1">
                        <CardHeader className="text-center">
                            <div className="flex justify-center mb-4">
                                <Avatar className="h-24 w-24">
                                    <AvatarImage src={pengguna.foto_profil} alt={pengguna.nama_lengkap || pengguna.nama} />
                                    <AvatarFallback className="text-xl">
                                        {getInitials(pengguna.nama_lengkap || pengguna.nama)}
                                    </AvatarFallback>
                                </Avatar>
                            </div>
                            <CardTitle className="text-xl">{pengguna.nama_lengkap || pengguna.nama || 'Nama tidak tersedia'}</CardTitle>
                            <p className="text-sm text-muted-foreground">{pengguna.email || 'Email tidak tersedia'}</p>
                            <div className="flex justify-center gap-2 mt-2">
                                <Badge className={getRoleBadgeColor(pengguna.role)}>
                                    {getRoleDisplayName(pengguna.role)}
                                </Badge>
                                <Badge className={pengguna.aktif ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                                    {pengguna.aktif ? 'Aktif' : 'Tidak Aktif'}
                                </Badge>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <User className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">ID Pengguna</p>
                                        <p className="font-medium">#{pengguna.id}</p>
                                    </div>
                                </div>
                                <Separator />
                                <div className="flex items-center gap-3">
                                    <Mail className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Email</p>
                                        <p className="font-medium">{pengguna.email || '-'}</p>
                                        {pengguna.email_verified_at && (
                                            <p className="text-xs text-green-600">✓ Terverifikasi</p>
                                        )}
                                    </div>
                                </div>
                                {pengguna.telepon && (
                                    <>
                                        <Separator />
                                        <div className="flex items-center gap-3">
                                            <Phone className="h-4 w-4 text-muted-foreground" />
                                            <div>
                                                <p className="text-sm text-muted-foreground">Telepon</p>
                                                <p className="font-medium">{pengguna.telepon}</p>
                                            </div>
                                        </div>
                                    </>
                                )}
                                <Separator />
                                <div className="flex items-center gap-3">
                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Terdaftar</p>
                                        <p className="font-medium">{formatDate(pengguna.created_at)}</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Statistics Cards */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                            <Card>
                                <CardContent className="p-4 text-center">
                                    <div className="text-2xl font-bold text-indigo-600">{userStats?.profile_completion ?? 0}%</div>
                                    <div className="text-sm text-muted-foreground">Profile Complete</div>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="p-4 text-center">
                                    <div className="text-2xl font-bold text-blue-600">{userStats?.sertifikasi_count ?? 0}</div>
                                    <div className="text-sm text-muted-foreground">Sertifikasi</div>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="p-4 text-center">
                                    <div className="text-2xl font-bold text-green-600">{userStats?.pkl_count ?? 0}</div>
                                    <div className="text-sm text-muted-foreground">PKL</div>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="p-4 text-center">
                                    <div className="text-2xl font-bold text-orange-600">{userStats?.activities_count ?? 0}</div>
                                    <div className="text-sm text-muted-foreground">Activities</div>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardContent className="p-4 text-center">
                                    <div className="text-2xl font-bold text-purple-600">{userStats?.documents_count ?? 0}</div>
                                    <div className="text-sm text-muted-foreground">Documents</div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Informasi Cards Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            {/* Informasi Personal */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <User className="h-5 w-5" />
                                        Informasi Personal
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-muted-foreground">Username</p>
                                            <p className="font-medium">{pengguna.nama || '-'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Nama Lengkap</p>
                                            <p className="font-medium">{pengguna.nama_lengkap || '-'}</p>
                                        </div>
                                    </div>
                                    <Separator />
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-muted-foreground">Email</p>
                                            <p className="font-medium">{pengguna.email || '-'}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Telepon</p>
                                            <p className="font-medium">{pengguna.telepon || '-'}</p>
                                        </div>
                                    </div>
                                    <Separator />
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-muted-foreground">Gender</p>
                                            <p className="font-medium">{getGenderDisplayName(pengguna.gender || '')}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Tanggal Lahir</p>
                                            <p className="font-medium">{pengguna.tanggal_lahir ? formatDate(pengguna.tanggal_lahir) : '-'}</p>
                                        </div>
                                    </div>
                                    <Separator />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Tempat Lahir</p>
                                        <p className="font-medium">{pengguna.tempat_lahir || '-'}</p>
                                    </div>
                                    <Separator />
                                    <div>
                                        <p className="text-sm text-muted-foreground">Alamat</p>
                                        <p className="font-medium">{pengguna.alamat || '-'}</p>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Informasi Akun */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Shield className="h-5 w-5" />
                                        Informasi Akun
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-muted-foreground">Tipe User</p>
                                            <p className="font-medium">{getRoleDisplayName(pengguna.role)}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Status</p>
                                            <Badge className={pengguna.aktif ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                                                {pengguna.aktif ? 'Aktif' : 'Tidak Aktif'}
                                            </Badge>
                                        </div>
                                    </div>
                                    <Separator />
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-sm text-muted-foreground">Terdaftar</p>
                                            <p className="font-medium">{formatDate(pengguna.created_at)}</p>
                                        </div>
                                        <div>
                                            <p className="text-sm text-muted-foreground">Update Terakhir</p>
                                            <p className="font-medium">{formatDate(pengguna.updated_at)}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Informasi Pendidikan */}
                            {pklData && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <GraduationCap className="h-5 w-5" />
                                            Informasi Pendidikan
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div>
                                            <p className="text-sm text-muted-foreground">Sekolah/Universitas</p>
                                            <p className="font-medium">{pklData.institusi || '-'}</p>
                                        </div>
                                        <Separator />
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-sm text-muted-foreground">Jurusan</p>
                                                <p className="font-medium">{pklData.jurusan || '-'}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-muted-foreground">Kelas/Semester</p>
                                                <p className="font-medium">{pklData.semester || '-'}</p>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Informasi PKL */}
                            {pklData && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Briefcase className="h-5 w-5" />
                                            Informasi PKL
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <p className="text-sm text-muted-foreground">Transportasi</p>
                                                <p className="font-medium">{pklData.transportasi || '-'}</p>
                                            </div>
                                            <div>
                                                <p className="text-sm text-muted-foreground">Bidang Minat</p>
                                                <p className="font-medium">{pklData.bidang_minat || '-'}</p>
                                            </div>
                                        </div>
                                        <Separator />
                                        <div>
                                            <p className="text-sm text-muted-foreground">Tipe Bidang</p>
                                            <p className="font-medium">{pklData.tipe_bidang || '-'}</p>
                                        </div>
                                        <Separator />
                                        <div>
                                            <p className="text-sm text-muted-foreground mb-2">Motivasi</p>
                                            <div className="flex items-center gap-3">
                                                <Progress value={(pklData.motivasi || 0) * 10} className="flex-1" />
                                                <span className="font-medium text-sm">{pklData.motivasi || 0}/10</span>
                                            </div>
                                        </div>
                                        <Separator />
                                        <div>
                                            <p className="text-sm text-muted-foreground">Self Rating</p>
                                            <p className="font-medium">{pklData.self_rating || '-'}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

                            {/* Equipment & Skills */}
                            {pklData && (
                                <Card className="lg:col-span-2">
                                    <CardHeader>
                                        <CardTitle className="flex items-center gap-2">
                                            <Award className="h-5 w-5" />
                                            Equipment & Skills
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                            <div className="flex items-center gap-3 p-3 border rounded-lg">
                                                {pklData.laptop === 'ya' ? (
                                                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                                                ) : (
                                                    <XCircle className="h-5 w-5 text-red-600" />
                                                )}
                                                <span className="font-medium">Laptop</span>
                                            </div>
                                            <div className="flex items-center gap-3 p-3 border rounded-lg">
                                                {pklData.dslr === 'ya' ? (
                                                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                                                ) : (
                                                    <XCircle className="h-5 w-5 text-red-600" />
                                                )}
                                                <span className="font-medium">DSLR</span>
                                            </div>
                                            <div className="flex items-center gap-3 p-3 border rounded-lg">
                                                {pklData.video_review === 'ya' ? (
                                                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                                                ) : (
                                                    <XCircle className="h-5 w-5 text-red-600" />
                                                )}
                                                <span className="font-medium">Video Review</span>
                                            </div>
                                            <div className="flex items-center gap-3 p-3 border rounded-lg">
                                                {pklData.content_creation === 'ya' ? (
                                                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                                                ) : (
                                                    <XCircle className="h-5 w-5 text-red-600" />
                                                )}
                                                <span className="font-medium">Content Creation</span>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}
                        </div>

                    </div>
                </div>

                {/* System Information */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Shield className="h-5 w-5" />
                            Informasi Sistem
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <div>
                                <span className="text-sm font-medium text-muted-foreground">Role</span>
                                <div className="mt-1">
                                    <Badge className={getRoleBadgeColor(pengguna.role)}>
                                        {getRoleDisplayName(pengguna.role)}
                                    </Badge>
                                </div>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-muted-foreground">Tipe Pengguna</span>
                                <div className="mt-1">
                                    <Badge variant="outline">
                                        {pengguna.role.charAt(0).toUpperCase() + pengguna.role.slice(1)}
                                    </Badge>
                                </div>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-muted-foreground">Status Akun</span>
                                <div className="mt-1">
                                    <Badge className={pengguna.aktif ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                                        {pengguna.aktif ? 'Aktif' : 'Tidak Aktif'}
                                    </Badge>
                                </div>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-muted-foreground">Status Aktif</span>
                                <div className="mt-1">
                                    <Badge className={pengguna.aktif ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                                        {pengguna.aktif ? 'Aktif' : 'Tidak Aktif'}
                                    </Badge>
                                </div>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-muted-foreground">Tanggal Daftar</span>
                                <p className="mt-1 text-base">{formatDate(pengguna.created_at)}</p>
                            </div>
                            <div>
                                <span className="text-sm font-medium text-muted-foreground">Terakhir Update</span>
                                <p className="mt-1 text-base">{formatDate(pengguna.updated_at)}</p>
                            </div>
                            {pengguna.email_verified_at && (
                                <div>
                                    <span className="text-sm font-medium text-muted-foreground">Email Terverifikasi</span>
                                    <p className="mt-1 text-base">{formatDate(pengguna.email_verified_at)}</p>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Recent Activities */}
                {pengguna.aktivitas && pengguna.aktivitas.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Clock className="h-5 w-5" />
                                Aktivitas Terbaru
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {pengguna.aktivitas.slice(0, 5).map((aktivitas) => (
                                    <div key={aktivitas.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div>
                                            <p className="font-medium text-sm">{aktivitas.jenis_aktivitas}</p>
                                            <p className="text-sm text-muted-foreground">{aktivitas.deskripsi}</p>
                                        </div>
                                        <span className="text-xs text-muted-foreground">
                                            {formatDate(aktivitas.created_at)}
                                        </span>
                                    </div>
                                ))}
                                {pengguna.aktivitas.length > 5 && (
                                    <p className="text-sm text-center text-muted-foreground pt-2">
                                        ... dan {pengguna.aktivitas.length - 5} aktivitas lainnya
                                    </p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                )}

            </div>
        </AppLayout>
    );
}
