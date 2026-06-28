<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('loans', function (Blueprint $table) {
            $table->index('status');
            $table->index('disbursed_on_date');
            $table->index('expected_disbursement_date');
        });

        Schema::table('loan_repayment_schedules', function (Blueprint $table) {
            $table->index('due_date');
            $table->index(['loan_id', 'due_date']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('loans', function (Blueprint $table) {
            $table->dropIndex(['status']);
            $table->dropIndex(['disbursed_on_date']);
            $table->dropIndex(['expected_disbursement_date']);
        });

        Schema::table('loan_repayment_schedules', function (Blueprint $table) {
            $table->dropIndex(['due_date']);
            $table->dropIndex(['loan_id', 'due_date']);
        });
    }
};
