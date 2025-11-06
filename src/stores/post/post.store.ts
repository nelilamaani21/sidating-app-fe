import type { PostResponse, PostRequest } from '@/interfaces/post.interface';
import { defineStore } from 'pinia';
import axios from 'axios';
import { toast } from 'vue-sonner';
import type { CommonResponseInterface } from '@/interfaces/common.response.interface';
import { useRouter } from 'vue-router';
import { getAuthToken, handleAuthError } from '@/lib/auth';

const basePostUrl = import.meta.env.VITE_API_URL + '/posts';

export const usePostStore = defineStore('post', {
  state: () => ({
    posts: [] as PostResponse[],
    loading: false,
    error: null as string | null,
  }),

  actions: {
    async fetchPosts() {
      this.loading = true;
      this.error = null;
      const router = useRouter();
      const token = getAuthToken();
      try {
        const response = await axios.get<CommonResponseInterface<PostResponse[]>>(basePostUrl, {headers: { Authorization: `Bearer ${token}` }});
        this.posts = response.data.data;

        if (this.posts.length === 0) {
          toast.warning('Belum ada post yang dibuat.');
        } else {
          toast.success('Data post berhasil dimuat.');
        }

        return response.data.data;
      } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            await handleAuthError(error.response.status, router);
        }
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error saat memuat post: ${this.error ?? ''}`);
      } finally {
        this.loading = false;
      }
    },

    async getPostById(postId: string) {
      this.loading = true;
      this.error = null;
      const router = useRouter();
      const token = getAuthToken();
      try {
        const response = await axios.get<CommonResponseInterface<PostResponse>>(`${basePostUrl}/${postId}`, {headers: { Authorization: `Bearer ${token}` }});
        return response.data.data;
      } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            await handleAuthError(error.response.status, router);
        }
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error saat memuat detail post: ${this.error ?? ''}`);
        return null;
      } finally {
        this.loading = false;
      }
    },

    async createPost(postData: PostRequest) {
      this.loading = true;
      this.error = null;
      const router = useRouter();
      const token = getAuthToken();
      try {
        const response = await axios.post<CommonResponseInterface<PostResponse>>(`${basePostUrl}/create`, postData, {headers: { Authorization: `Bearer ${token}` }});

        if (response.status === 200 || response.status === 201) {
          this.posts.push(response.data.data);
          toast.success('Post berhasil dibuat.');
          return response.data.data;
        } else if (response.status === 400) {
          toast.warning('Gagal membuat post: Data tidak valid.');
        }
      } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            await handleAuthError(error.response.status, router);
        }
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error saat membuat post: ${this.error ?? ''}`);
      } finally {
        this.loading = false;
      }
    },

    async updatePost(postData: PostRequest) {
      this.loading = true;
      this.error = null;
      const router = useRouter();
      const token = getAuthToken();
      try {
        const response = await axios.put<CommonResponseInterface<PostResponse>>(`${basePostUrl}/update`, postData, {headers: { Authorization: `Bearer ${token}` }});

        if (response.status === 200) {
          toast.success('Post berhasil diperbarui.');
          await this.fetchPosts();
          return response.data.data;
        } else if (response.status === 404) {
          toast.warning('Post tidak ditemukan.');
        } else if (response.status === 400) {
          toast.warning('Gagal memperbarui post: Data tidak valid.');
        }
      } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            await handleAuthError(error.response.status, router);
        }
        this.error = error instanceof Error ? error.message : 'Unknown error';
        toast.error(`Error saat memperbarui post: ${this.error ?? ''}`);
      } finally {
        this.loading = false;
      }
    },

    async deletePost(postId: string) {
    this.loading = true
    this.error = null
    const router = useRouter();
    const token = getAuthToken();
    try {
      // sesuai backend: DELETE /api/posts/delete (body JSON)
      const response = await axios.delete(`${basePostUrl}/delete`, {
        data: { id: postId }, // dikirim lewat body
        headers: {  // penting!
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
      })

      if (response.status === 200) {
        toast.success('Post berhasil dihapus!')
        await this.fetchPosts()
      } else if (response.status === 404) {
        toast.warning('Post tidak ditemukan!')
      } else {
        toast.warning('Gagal menghapus post.')
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
          await handleAuthError(error.response.status, router);
      }
      this.error = error instanceof Error ? error.message : 'Unknown error'
      console.error('DELETE ERROR:', error)
      toast.error(`Error saat menghapus post: ${this.error}`)
    } finally {
      this.loading = false
    }
  },




  async likePost(postId: string) {
    const router = useRouter();
      const token = getAuthToken();
      try {
        const body = {
          id: postId
        };

        const response = await axios.post<CommonResponseInterface<PostResponse>>(
          `${basePostUrl}/like`,
          body, // 👈 dikirim sebagai body JSON
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }
        );
        toast.success('Post berhasil di-like.');
        await this.fetchPosts();
        return response.data.data;
      } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            await handleAuthError(error.response.status, router);
        }
        toast.error('Gagal melakukan like post.');
      }
    },
  },
});
