import { Head, Link, router, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Save, User, Shield, UserPlus } from 'lucide-react';
import type { BreadcrumbItem } from '@/types';

export default function UserCreate() {
    const { data, setData, post, processing, errors } = useForm({
        nama: '',
        nama_lengkap: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: 'mahasiswa',
        telepon: '',
        alamat: '',
        tanggal_lahir: '',
        tempat_lahir: '',
        gender: '',
        institusi: '',
        jurusan: '',
        semester: '',
        status_akun: 'aktif'
    });

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Manajemen Pengguna', href: '/admin/pengguna' },
        { title: 'Tambah Pengguna', href: '/admin/pengguna/create' }
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        
        post('/admin/pengguna', {
            preserveScroll: true,
            onSuccess: () => {
                router.get('/admin/pengguna');
            }
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Tambah Pengguna Baru" />
            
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
                            <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
                                <UserPlus className="h-8 w-8" />
                                Tambah Pengguna Baru
                            </h1>
                            <p className="text-muted-foreground">Buat akun pengguna baru dalam sistem</p>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Informasi Dasar */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <User className="h-5 w-5" />
                                    Informasi Dasar
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="nama">Nama Panggilan <span className="text-red-500">*</span></Label>
                                        <Input
                                            id="nama"
                                            value={data.nama}
                                            onChange={(e) => setData('nama', e.target.value)}
                                            placeholder="Masukkan nama panggilan"
                                            required
                                        />
                                        {errors.nama && <p className="text-sm text-red-500">{errors.nama}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="nama_lengkap">Nama Lengkap</Label>
                                        <Input
                                            id="nama_lengkap"
                                            value={data.nama_lengkap}
                                            onChange={(e) => setData('nama_lengkap', e.target.value)}
                                            placeholder="Masukkan nama lengkap"
                                        />
                                        {errors.nama_lengkap && <p className="text-sm text-red-500">{errors.nama_lengkap}</p>}
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email <span className="text-red-500">*</span></Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            placeholder="Masukkan email"
                                            required
                                        />
                                        {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="telepon">Telepon</Label>
                                        <Input
                                            id="telepon"
                                            value={data.telepon}
                                            onChange={(e) => setData('telepon', e.target.value)}
                                            placeholder="Masukkan nomor telepon"
                                        />
                                        {errors.telepon && <p className="text-sm text-red-500">{errors.telepon}</p>}
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="gender">Jenis Kelamin</Label>
                                        <Select value={data.gender} onValueChange={(value) => setData('gender', value)}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Pilih jenis kelamin" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="laki-laki">Laki-laki</SelectItem>
                                                <SelectItem value="perempuan">Perempuan</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {errors.gender && <p className="text-sm text-red-500">{errors.gender}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="tempat_lahir">Tempat Lahir</Label>
                                        <Input
                                            id="tempat_lahir"
                                            value={data.tempat_lahir}
                                            onChange={(e) => setData('tempat_lahir', e.target.value)}
                                            placeholder="Masukkan tempat lahir"
                                        />
                                        {errors.tempat_lahir && <p className="text-sm text-red-500">{errors.tempat_lahir}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="tanggal_lahir">Tanggal Lahir</Label>
                                        <Input
                                            id="tanggal_lahir"
                                            type="date"
                                            value={data.tanggal_lahir}
                                            onChange={(e) => setData('tanggal_lahir', e.target.value)}
                                        />
                                        {errors.tanggal_lahir && <p className="text-sm text-red-500">{errors.tanggal_lahir}</p>}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="alamat">Alamat</Label>
                                    <Textarea
                                        id="alamat"
                                        value={data.alamat}
                                        onChange={(e) => setData('alamat', e.target.value)}
                                        placeholder="Masukkan alamat lengkap"
                                        rows={3}
                                    />
                                    {errors.alamat && <p className="text-sm text-red-500">{errors.alamat}</p>}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Informasi Sistem */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Shield className="h-5 w-5" />
                                    Informasi Sistem & Keamanan
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="role">Role <span className="text-red-500">*</span></Label>
                                        <Select value={data.role} onValueChange={(value) => setData('role', value)}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Pilih role" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="mahasiswa">Mahasiswa</SelectItem>
                                                <SelectItem value="instruktur">Instruktur</SelectItem>
                                                <SelectItem value="asesor">Asesor</SelectItem>
                                                <SelectItem value="admin">Admin</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {errors.role && <p className="text-sm text-red-500">{errors.role}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="status_akun">Status Akun <span className="text-red-500">*</span></Label>
                                        <Select value={data.status_akun} onValueChange={(value) => setData('status_akun', value)}>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Pilih status" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="aktif">Aktif</SelectItem>
                                                <SelectItem value="pending">Pending</SelectItem>
                                                <SelectItem value="ditangguhkan">Ditangguhkan</SelectItem>
                                                <SelectItem value="diblokir">Diblokir</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        {errors.status_akun && <p className="text-sm text-red-500">{errors.status_akun}</p>}
                                    </div>
                                </div>

                                <Separator />

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="password">Password <span className="text-red-500">*</span></Label>
                                        <Input
                                            id="password"
                                            type="password"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            placeholder="Masukkan password (min. 8 karakter)"
                                            required
                                        />
                                        {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="password_confirmation">Konfirmasi Password <span className="text-red-500">*</span></Label>
                                        <Input
                                            id="password_confirmation"
                                            type="password"
                                            value={data.password_confirmation}
                                            onChange={(e) => setData('password_confirmation', e.target.value)}
                                            placeholder="Konfirmasi password"
                                            required
                                        />
                                        {errors.password_confirmation && <p className="text-sm text-red-500">{errors.password_confirmation}</p>}
                                    </div>
                                </div>

                                <Separator />

                                {/* Informasi Akademik (Optional - untuk mahasiswa) */}
                                {data.role === 'mahasiswa' && (
                                    <div className="space-y-4">
                                        <h4 className="font-semibold text-sm text-muted-foreground">Informasi Akademik (Opsional)</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="institusi">Institusi</Label>
                                                <Input
                                                    id="institusi"
                                                    value={data.institusi}
                                                    onChange={(e) => setData('institusi', e.target.value)}
                                                    placeholder="Nama universitas/institusi"
                                                />
                                                {errors.institusi && <p className="text-sm text-red-500">{errors.institusi}</p>}
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="jurusan">Jurusan</Label>
                                                <Input
                                                    id="jurusan"
                                                    value={data.jurusan}
                                                    onChange={(e) => setData('jurusan', e.target.value)}
                                                    placeholder="Nama jurusan"
                                                />
                                                {errors.jurusan && <p className="text-sm text-red-500">{errors.jurusan}</p>}
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="semester">Semester</Label>
                                            <Input
                                                id="semester"
                                                type="number"
                                                min="1"
                                                max="14"
                                                value={data.semester}
                                                onChange={(e) => setData('semester', e.target.value)}
                                                placeholder="Semester saat ini"
                                            />
                                            {errors.semester && <p className="text-sm text-red-500">{errors.semester}</p>}
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Submit Button */}
                    <Card className="bg-muted/50">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <Button type="submit" disabled={processing} className="flex items-center gap-2">
                                    <Save className="h-4 w-4" />
                                    {processing ? 'Menyimpan...' : 'Simpan Pengguna'}
                                </Button>
                                <Button type="button" variant="outline" asChild>
                                    <Link href="/admin/pengguna">
                                        Batal
                                    </Link>
                                </Button>
                            </div>
                            <p className="text-sm text-muted-foreground mt-4">
                                <span className="text-red-500">*</span> Field yang wajib diisi
                            </p>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}
